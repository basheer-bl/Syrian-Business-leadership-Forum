import { useEffect, useState } from 'react'
import { BriefcaseBusiness } from 'lucide-react'
import { supabase } from '../investor/investorAuth.js'

const fallbackImages = {
  opportunities: '/media/v1/buildings-1100.webp',
  programs: '/media/v1/workspace-1100.webp',
  events: '/media/v1/conference-1100.webp',
  articles: '/media/v1/community-1100.webp',
}

function dateParts(value) {
  if (!value)
    return {
      date: '',
      month: '',
      monthAr: '',
      year: '',
      dateTime: '',
      dateAr: '',
    }
  const date = new Date(value)
  if (Number.isNaN(date.getTime()))
    return {
      date: '',
      month: '',
      monthAr: '',
      year: '',
      dateTime: '',
      dateAr: '',
    }
  return {
    date: String(date.getDate()),
    month: new Intl.DateTimeFormat('en', { month: 'short' })
      .format(date)
      .toUpperCase(),
    monthAr: new Intl.DateTimeFormat('ar', { month: 'long' }).format(date),
    year: String(date.getFullYear()),
    dateTime: value,
    dateAr: new Intl.DateTimeFormat('ar', { dateStyle: 'long' }).format(date),
  }
}

function adapt(table, row) {
  const base = {
    databaseId: row.id,
    homeSlot: row.home_slot,
    image: row.image_url || fallbackImages[table],
  }
  if (table === 'opportunities')
    return {
      ...base,
      id: row.reference,
      en: row.title_en,
      ar: row.title_ar,
      sector: row.sector_en,
      sectorAr: row.sector_ar,
      place: row.location_en,
      placeAr: row.location_ar,
      capital: row.capital_display,
      model: row.investment_model_en,
      modelAr: row.investment_model_ar,
      summary: row.summary_en,
      summaryAr: row.summary_ar,
      description: row.description_en,
      descriptionAr: row.description_ar,
      status: row.availability === 'open' ? 'Open' : 'Coming soon',
      category: row.sector_en,
    }
  if (table === 'programs')
    return {
      ...base,
      id: row.slug,
      icon: BriefcaseBusiness,
      title: row.title_en,
      ar: row.title_ar,
      desc: row.summary_en,
      descAr: row.summary_ar,
      body: row.body_en,
      bodyAr: row.body_ar,
    }
  if (table === 'events')
    return {
      ...base,
      ...dateParts(row.starts_at),
      id: row.slug,
      title: row.title_en,
      ar: row.title_ar,
      description: row.description_en,
      descriptionAr: row.description_ar,
      category: row.format_en,
      categoryAr: row.format_ar,
      place: row.location_en,
      placeAr: row.location_ar,
      location: row.location_en,
      locationAr: row.location_ar,
      format: row.format_en,
      formatAr: row.format_ar,
    }
  return {
    ...base,
    ...dateParts(row.published_at),
    id: row.slug,
    title: row.title_en,
    ar: row.title_ar,
    category: row.category_en,
    categoryAr: row.category_ar,
    summary: row.summary_en,
    summaryAr: row.summary_ar,
    body: row.body_en,
    bodyAr: row.body_ar,
  }
}

export function useContent(table, featuredOnly = false) {
  const [state, setState] = useState({ items: [], loading: true, error: false })
  useEffect(() => {
    let active = true
    if (!supabase) {
      setState({ items: [], loading: false, error: true })
      return
    }
    let query = supabase
      .from(table)
      .select('*')
      .eq('status', 'published')
    query = featuredOnly
      ? query.not('home_slot', 'is', null).order('home_slot')
      : query.order('created_at', { ascending: false })
    query
      .then(({ data, error }) => {
        if (active)
          setState({
            items: error ? [] : data.map((row) => adapt(table, row)),
            loading: false,
            error: Boolean(error),
          })
      })
      .catch(() => {
        if (active) setState({ items: [], loading: false, error: true })
      })
    return () => {
      active = false
    }
  }, [table, featuredOnly])
  return state
}

export function featured(items) {
  return items
    .filter((item) => item.homeSlot != null)
    .sort((a, b) => a.homeSlot - b.homeSlot)
}

export function ContentState({ state, lang }) {
  if (state.items.length) return null
  const ar = lang === 'ar'
  return (
    <div className="content-state" role={state.error ? 'alert' : 'status'}>
      <span className="content-state-line" aria-hidden="true" />
      <p>
        {state.loading
          ? ar
            ? 'جارٍ تحميل المحتوى…'
            : 'Loading content…'
          : state.error
            ? ar
              ? 'تعذّر تحميل المحتوى. يرجى المحاولة لاحقاً.'
              : 'Content is temporarily unavailable. Please try again later.'
            : ar
              ? 'المحتوى قادم قريباً'
              : 'Coming soon'}
      </p>
    </div>
  )
}
