import {
  activeBackgroundCard,
  clearSectionBackground,
} from '../shared/sectionBackgrounds.js'
import { ResponsivePhoto } from '../shared/sitePhotos.jsx'
import { useState, useRef, useEffect } from 'react'
import HomeBackground, {
  useHomeBackgroundMode,
} from '../shared/HomeBackground.jsx'
import { useReducedMotion } from 'framer-motion'
import { tr } from '../shared/siteCopy.js'
import { useContent, ContentState } from '../shared/useContent.jsx'
import {
  PageHero,
  FilterDropdown,
  Reveal,
  ProjectCard,
  Callout,
  SectionHead,
  Modal,
} from '../shared/siteUi.jsx'
import {
  Search,
  X,
  LockKeyhole,
  ArrowUpRight,
  Check,
  BriefcaseBusiness,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useSubmission, SubmissionError } from '../shared/useSubmission.jsx'
import { supabase } from '../investor/investorAuth.js'

export function Opportunities({ lang }) {
  const projectState = useContent('opportunities')
  const projects = projectState.items
  const [q, setQ] = useState(''),
    [sector, setSector] = useState('All'),
    [status, setStatus] = useState('All'),
    listingRef = useRef(null)
  const autoBackground = useHomeBackgroundMode()
  const reduceMotion = useReducedMotion()
  const searchPlaceholder = autoBackground
    ? lang === 'ar'
      ? 'ابحث عن مشروع أو موقع'
      : 'Search projects or locations'
    : tr(lang, 'filter')
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const section = listingRef.current
        const card = section && activeBackgroundCard(section)
        if (!card) return
        const { top, bottom } = card.getBoundingClientRect()
        if (!card.isConnected || bottom <= 0 || top >= window.innerHeight) {
          clearSectionBackground(section, 'opportunity')
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  const sectors = [
    ['All', tr(lang, 'allSectors')],
    ['Mining', lang === 'ar' ? 'التعدين والمعادن' : 'Mining & minerals'],
    ['Energy', lang === 'ar' ? 'النفط والطاقة' : 'Oil & energy'],
    ['Industry', lang === 'ar' ? 'الصناعة' : 'Manufacturing'],
    ['Infrastructure', lang === 'ar' ? 'البنية التحتية' : 'Infrastructure'],
  ]
  const query = q.trim().toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en')
  const filtered = projects.filter((p) => {
    const searchable = [
      p.en,
      p.ar,
      p.place,
      p.placeAr,
      p.id,
      p.sector,
      p.sectorAr,
      p.summary,
      p.summaryAr,
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase(lang === 'ar' ? 'ar' : 'en')
    return (
      searchable.includes(query) &&
      (sector === 'All' ||
        p.category.toLowerCase().includes(sector.toLowerCase()) ||
        (sector === 'Industry' && /manufactur/i.test(p.category))) &&
      (status === 'All' || p.status === status)
    )
  })
  const clearFilters = () => {
    setQ('')
    setSector('All')
    setStatus('All')
  }
  return (
    <main className={`opportunities-page${lang === 'ar' ? ' rtl' : ''}`}>
      <PageHero
        eyebrow={lang === 'ar' ? 'السوق الاستثمارية' : 'THE MARKETPLACE'}
        title={tr(lang, 'investment')}
        sub={
          lang === 'ar'
            ? 'استكشف فرصاً استثمارية في قطاعات واعدة، واكتشف أين يمكن لخبرتك أن تصنع فرقاً.'
            : 'Explore opportunities across promising sectors and discover where your experience can make a difference.'
        }
      />
      <section
        ref={listingRef}
        className="section-pad opportunities-listing opportunity-section"
      >
        {autoBackground && (
          <HomeBackground
            images={filtered.map((project) => project.image)}
            enabled={!reduceMotion}
          />
        )}
        <div className="container">
          <div className="filter-panel">
            <div className="search-box">
              <Search size={18} />
              <input
                aria-label={
                  lang === 'ar' ? 'ابحث عن فرصة' : 'Search opportunities'
                }
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={searchPlaceholder}
              />
              {q && (
                <button
                  type="button"
                  className="filter-clear"
                  aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                  onClick={() => setQ('')}
                >
                  <X size={15} />
                </button>
              )}
            </div>
            <FilterDropdown
              lang={lang}
              label={tr(lang, 'sector')}
              value={sector}
              options={sectors.map(([value, label]) => ({ value, label }))}
              onChange={setSector}
            />
            <FilterDropdown
              lang={lang}
              label={lang === 'ar' ? 'الحالة' : 'Availability'}
              value={status}
              options={[
                { value: 'All', label: lang === 'ar' ? 'الكل' : 'All' },
                { value: 'Open', label: tr(lang, 'open') },
                { value: 'Coming soon', label: tr(lang, 'closed') },
              ]}
              onChange={setStatus}
            />
          </div>
          {!projectState.items.length ? (
            <ContentState state={projectState} lang={lang} />
          ) : filtered.length ? (
            <div className="project-grid">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.04}>
                  <ProjectCard
                    project={p}
                    lang={lang}
                    hoverBackground={!autoBackground}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={28} />
              <p>{tr(lang, 'noResults')}</p>
              <button className="text-link" onClick={clearFilters}>
                {lang === 'ar' ? 'مسح عوامل التصفية' : 'Clear filters'}
              </button>
            </div>
          )}
          <div className="access-note">
            <span className="access-note-icon">
              <LockKeyhole size={20} />
            </span>
            <div className="access-note-copy">
              <b>{tr(lang, 'guide')}</b>
              <p>
                {lang === 'ar'
                  ? 'ابدأ بملخص المشروع المنشور. لطلب وثائق إضافية، سجّل الدخول وأرسل طلب وصول لمراجعته من فريق المنتدى.'
                  : 'Start with the public project summary. Sign in to request additional documentation; the BLF team reviews each request.'}
              </p>
            </div>
            <Link to="/investor" className="access-note-action">
              {tr(lang, 'account')}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </main>
  )
}

function InterestForm({ lang, project, close }) {
  const submission = useSubmission('investment', lang)
  const [done, setDone] = useState(false)
  const [kind, setKind] = useState('interest')
  const isArabic = lang === 'ar'
  const title = isArabic ? project.ar : project.en
  const enquiryLabel = isArabic ? 'نوع الطلب' : 'Enquiry type'

  if (done)
    return (
      <div className="form-success" role="status">
        <div>
          <Check size={23} />
        </div>
        <h3>{tr(lang, 'sendSuccess')}</h3>
        <p>
          {isArabic
            ? 'سيتواصل فريق المنتدى معك بعد مراجعة الطلب.'
            : 'The BLF team will review your enquiry and follow up.'}
        </p>
        <button className="btn btn-green" type="button" onClick={close}>
          {tr(lang, 'close')}
        </button>
      </div>
    )

  return (
    <>
      <div className="interest-project-context">
        <span className="interest-project-icon">
          <BriefcaseBusiness size={18} />
        </span>
        <div className="interest-project-copy">
          <span>{isArabic ? 'الفرصة المختارة' : 'SELECTED OPPORTUNITY'}</span>
          <strong dir="auto">{title}</strong>
        </div>
        <small dir="ltr">{project.id}</small>
      </div>
      <p className="interest-intro">
        {isArabic
          ? 'أرسل بياناتك وسيتواصل معك فريق المنتدى لمناقشة الخطوة المناسبة لهذه الفرصة.'
          : 'Share your details and the BLF team will follow up about the next step for this opportunity.'}
      </p>
      <form
        className="interest-form investment-interest-form"
        onSubmit={async (e) => {
          e.preventDefault()
          if (
            await submission.submit(e.currentTarget, {
              opportunityId: project.databaseId,
              subject: kind,
            })
          )
            setDone(true)
        }}
      >
        <SubmissionError message={submission.error} />
        <div className="custom-form-field">
          <label htmlFor="interest-type">{enquiryLabel}</label>
          <FilterDropdown
            lang={lang}
            label={enquiryLabel}
            value={kind}
            options={[
              { value: 'interest', label: tr(lang, 'express') },
              { value: 'study', label: tr(lang, 'requestStudy') },
              { value: 'meeting', label: tr(lang, 'meeting') },
            ]}
            onChange={setKind}
            className="form-select"
            id="interest-type"
            name="kind"
            showLabel={false}
          />
        </div>
        <div className="form-row">
          <label htmlFor="investor-name">
            {tr(lang, 'name')}
            <input
              id="investor-name"
              name="name"
              autoComplete="name"
              required
            />
          </label>
          <label htmlFor="investor-email">
            {tr(lang, 'email')}
            <input
              id="investor-email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              required
            />
          </label>
        </div>
        <label htmlFor="investor-company">
          {tr(lang, 'company')}
          <input
            id="investor-company"
            name="company"
            autoComplete="organization"
            required
          />
        </label>
        <label htmlFor="investor-message">
          {tr(lang, 'message')}
          <textarea
            id="investor-message"
            name="message"
            rows="4"
            required
            placeholder={
              isArabic
                ? 'ما الذي ترغب بمعرفته أو مناقشته بشأن هذه الفرصة؟'
                : 'What would you like to know or discuss about this opportunity?'
            }
          />
        </label>
        <p className="form-note">
          <ShieldCheck size={15} />
          <span>{tr(lang, 'formNote')}</span>
        </p>
        <button
          className="btn btn-green full"
          type="submit"
          disabled={submission.pending}
        >
          <span>{tr(lang, 'send')}</span>
          <ArrowUpRight size={16} />
        </button>
        <span className="form-disclaimer">
          {isArabic
            ? 'للوصول إلى دراسة الجدوى، يلزم تسجيل الدخول وموافقة المنتدى وقبول اتفاقية عدم الإفصاح.'
            : 'Access to feasibility studies requires sign-in, BLF approval and acceptance of a non-disclosure agreement.'}
        </span>
      </form>
    </>
  )
}

export function ProjectDetail({ lang }) {
  const { id } = useParams()
  const projectState = useContent('opportunities')
  const projects = projectState.items
  const p = projects.find((x) => x.id === id)
  const [modal, setModal] = useState(false)
  const [user, setUser] = useState(null)
  const [saved, setSaved] = useState(false)
  const [savePending, setSavePending] = useState(false)
  const [saveError, setSaveError] = useState(false)
  const isArabic = lang === 'ar'
  useEffect(() => {
    let active = true
    async function loadSaved() {
      if (!supabase || !p?.databaseId) return
      const {
        data: { user: currentUser },
        error,
      } = await supabase.auth.getUser()
      if (!active || error || !currentUser) return
      const result = await supabase
        .from('saved_opportunities')
        .select('opportunity_id')
        .eq('user_id', currentUser.id)
        .eq('opportunity_id', p.databaseId)
        .maybeSingle()
      if (active) {
        setUser(currentUser)
        if (!result.error) setSaved(Boolean(result.data))
        else setSaveError(true)
      }
    }
    loadSaved()
    return () => {
      active = false
    }
  }, [p?.databaseId])
  if (!p)
    return (
      <section className="section-pad container">
        <ContentState state={{ ...projectState, items: [] }} lang={lang} />
      </section>
    )
  async function toggleSaved() {
    if (!user || savePending) return
    setSavePending(true)
    setSaveError(false)
    const query = saved
      ? supabase
          .from('saved_opportunities')
          .delete()
          .eq('user_id', user.id)
          .eq('opportunity_id', p.databaseId)
      : supabase
          .from('saved_opportunities')
          .insert({ user_id: user.id, opportunity_id: p.databaseId })
    const result = await query
    if (result.error) setSaveError(true)
    else setSaved(!saved)
    setSavePending(false)
  }
  const title = isArabic ? p.ar : p.en
  const sector = isArabic ? p.sectorAr : p.sector
  const statusLabel =
    p.status === 'Open' ? tr(lang, 'open') : tr(lang, 'closed')
  return (
    <>
      <div
        className="breadcrumbs container"
        aria-label={isArabic ? 'مسار التنقل' : 'Breadcrumb'}
      >
        <Link to="/">{tr(lang, 'nav')[0]}</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <Link to="/opportunities">{tr(lang, 'investment')}</Link>
        <ChevronRight size={14} aria-hidden="true" />
        <span>{p.id}</span>
      </div>
      <main className="opportunity-detail">
        <section
          className="detail-top container"
          aria-labelledby="project-title"
        >
          <div className="detail-copy">
            <div className="detail-meta">
              <span className="eyebrow">
                {sector}
                <span className="detail-meta-dot" aria-hidden="true">
                  ·
                </span>
                {p.id}
              </span>
              <span
                className={
                  p.status === 'Open'
                    ? 'project-status'
                    : 'project-status closed'
                }
              >
                <i aria-hidden="true" />
                {statusLabel}
              </span>
            </div>
            <h1 id="project-title">{title}</h1>
            <p className="detail-summary">
              {isArabic ? p.summaryAr : p.summary}
            </p>
          </div>
          <figure className="detail-image">
            <ResponsivePhoto
              source={p.image}
              alt={title}
              sizes="(max-width: 900px) 100vw, 55vw"
              fetchPriority="high"
            />
            <figcaption className="detail-image-caption">
              {isArabic ? 'صورة توضيحية' : 'Illustrative image'}
            </figcaption>
          </figure>
        </section>
        <section
          className="detail-content container"
          aria-label={isArabic ? 'تفاصيل المشروع' : 'Project details'}
        >
          <div className="detail-main">
            <span className="eyebrow">
              {isArabic ? 'نظرة عامة' : 'PROJECT OVERVIEW'}
            </span>
            <h2>{isArabic ? 'حول المشروع' : 'About the project'}</h2>
            <p className="detail-lead">
              {isArabic
                ? p.descriptionAr || p.summaryAr
                : p.description || p.summary}
            </p>
            <hr className="detail-summary-rule" aria-hidden="true" />
          </div>
          <aside
            className="project-facts"
            aria-label={isArabic ? 'ملخص الفرصة' : 'Opportunity summary'}
          >
            <span className="eyebrow">
              {isArabic ? 'ملخص الفرصة' : 'AT A GLANCE'}
            </span>
            {[
              [tr(lang, 'status'), statusLabel],
              [tr(lang, 'sector'), sector],
              [tr(lang, 'place'), isArabic ? p.placeAr : p.place],
              [tr(lang, 'capital'), p.capital, 'ltr'],
              [tr(lang, 'model'), isArabic ? p.modelAr : p.model],
            ].map(([label, value, direction = 'auto']) => (
              <div className="fact-row" key={label}>
                <span>{label}</span>
                <b>
                  <bdi dir={direction}>{value}</bdi>
                </b>
              </div>
            ))}
            <button
              className="btn btn-green full"
              onClick={() => setModal(true)}
              disabled={p.status !== 'Open'}
            >
              <span>{tr(lang, 'startInvesting')}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            {user ? (
              <button
                type="button"
                className="btn btn-outline full"
                onClick={toggleSaved}
                disabled={savePending}
                aria-pressed={saved}
              >
                {saved
                  ? isArabic
                    ? 'إزالة من المحفوظات'
                    : 'Remove from saved'
                  : isArabic
                    ? 'حفظ الفرصة'
                    : 'Save opportunity'}
              </button>
            ) : (
              <Link
                className="btn btn-outline full"
                to={`/investor?lang=${lang}`}
              >
                {isArabic ? 'سجّل الدخول لحفظ الفرصة' : 'Sign in to save'}
              </Link>
            )}
            {saveError && (
              <p role="alert">
                {isArabic
                  ? 'تعذّر تحديث المحفوظات.'
                  : 'Could not update saved opportunities.'}
              </p>
            )}
          </aside>
        </section>
        <section className="related-section section-pad">
          <div className="container">
            <SectionHead
              eyebrow={isArabic ? 'فرص أخرى' : 'MORE OPPORTUNITIES'}
              title={
                isArabic ? 'اكتشف مشاريع أخرى' : 'Explore other opportunities'
              }
              sub={
                isArabic
                  ? 'اكتشف مشاريع إضافية في القطاعات التي تسهم في نمو سوريا.'
                  : 'Explore more projects across the sectors contributing to Syria’s growth.'
              }
            />
            <div className="project-grid">
              {projects
                .filter((x) => x.id !== p.id)
                .slice(0, 3)
                .map((x) => (
                  <ProjectCard key={x.id} project={x} lang={lang} />
                ))}
            </div>
            <div className="related-actions">
              <Link className="btn btn-green" to="/opportunities">
                <span>{tr(lang, 'viewAll')}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Modal
        className="investment-modal-panel"
        eyebrow={isArabic ? 'استفسار استثماري' : 'INVESTMENT ENQUIRY'}
        open={modal}
        close={() => setModal(false)}
        title={
          isArabic ? 'تواصل حول هذه الفرصة' : 'Enquire about this opportunity'
        }
      >
        <InterestForm lang={lang} project={p} close={() => setModal(false)} />
      </Modal>
    </>
  )
}
