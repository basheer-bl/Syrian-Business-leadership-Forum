import {
  clearSectionBackground,
  showSectionBackground,
} from './sectionBackgrounds.js'
import { ResponsivePhoto, homeHeroPhoto } from './sitePhotos.jsx'
import { m, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Landmark,
  Globe2,
  ChevronDown,
  Check,
  X,
} from 'lucide-react'
import { tr } from './siteCopy.js'
import { useState, useRef, useEffect } from 'react'

export function Reveal({ children, className = '', delay = 0 }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.13 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  link,
  href = '/opportunities',
  align = '',
}) {
  const localizedEyebrow =
    eyebrow === '02 — MARKETPLACE' && document.documentElement.dir === 'rtl'
      ? '02 — السوق'
      : eyebrow
  return (
    <div className={`section-head ${align}`}>
      <div>
        <span className="eyebrow">{localizedEyebrow}</span>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {link && (
        <Link className="text-link" to={href}>
          {link}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  )
}

export function ProjectCard({ project: p, lang, hoverBackground = true }) {
  const showOpportunityImage = ({ currentTarget }) => {
    showSectionBackground(
      currentTarget,
      currentTarget.closest('.opportunity-section'),
      'opportunity',
      p.image,
    )
  }
  const hideOpportunityImage = ({ currentTarget, relatedTarget }) => {
    const grid = currentTarget.closest('.project-grid')
    const nextCard =
      relatedTarget instanceof Element && relatedTarget.closest('.project-card')
    if (nextCard && grid?.contains(nextCard)) return
    clearSectionBackground(
      currentTarget.closest('.opportunity-section'),
      'opportunity',
    )
  }
  return (
    <Link
      className="project-card"

      to={`/opportunities/${p.id}`}
      onMouseEnter={hoverBackground ? showOpportunityImage : undefined}
      onMouseLeave={hoverBackground ? hideOpportunityImage : undefined}
      onFocus={hoverBackground ? showOpportunityImage : undefined}
      onBlur={hoverBackground ? hideOpportunityImage : undefined}
    >
      <div className="project-image">
        <ResponsivePhoto
          source={p.image}
          alt=""
          loading="lazy"
          sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw"
        />
        <span
          className={
            p.status === 'Open' ? 'project-status' : 'project-status closed'
          }
        >
          <i />
          {p.status === 'Open' ? tr(lang, 'open') : tr(lang, 'closed')}
        </span>
        <span className="project-arrow">
          <ArrowUpRight size={19} />
        </span>
      </div>
      <div className="project-info">
        <span className="project-sector">
          {lang === 'ar' ? p.sectorAr : p.sector}
        </span>
        <h3>{lang === 'ar' ? p.ar : p.en}</h3>
        <div className="project-meta">
          <span>
            <Landmark size={14} />
            {lang === 'ar' ? p.placeAr : p.place}
          </span>
          <span>{p.capital}</span>
        </div>
        <div className="card-bottom">
          <span>{p.id}</span>
          <span>
            {tr(lang, 'details')}
            <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ProgramCard({
  item: p,
  lang,
  index,
  href = '/programs',
  actionLabel,
  coverImage,
}) {
  const Icon = p.icon
  const action = actionLabel || tr(lang, 'learnMore')
  return (
    <article
      className="program-card"
      style={
        coverImage ? { backgroundImage: 'url(' + coverImage + ')' } : undefined
      }
    >
      <span className="program-num">0{index + 1}</span>
      <div className="program-icon">
        <Icon size={22} strokeWidth={1.4} />
      </div>
      <div className="program-card-content">
        <h3>{lang === 'ar' ? p.ar : p.title}</h3>
        <p>{lang === 'ar' ? p.descAr : p.desc}</p>
        <Link to={href} aria-label={action}>
          <span>{action}</span>
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  )
}

export function EventCard({ event: e, lang }) {
  const eventNumber = e.id
  return (
    <Link
      to={'/events/' + eventNumber}
      className={'event-card event-card-' + eventNumber}
      style={{ backgroundImage: `url("${e.image}")` }}
    >
      <time className="event-date" dateTime={e.dateTime}>
        <b>{e.date}</b>
        <span>{lang === 'ar' ? e.monthAr : e.month}</span>
        <small>{e.year}</small>
      </time>
      <div className="event-copy">
        <span>{lang === 'ar' ? e.categoryAr : e.category}</span>
        <h3>{lang === 'ar' ? e.ar : e.title}</h3>
        <p>
          <Globe2 size={14} />
          {lang === 'ar' ? e.placeAr : e.place}
        </p>
      </div>
      <ArrowUpRight className="event-arrow" size={19} />
    </Link>
  )
}

export function StoryGrid({ lang, entries = [] }) {
  return (
    <div className="story-grid">
      {entries.map((s) => {
        const articleId = s.id
        return (
          <Link to={'/news/' + articleId} className="story-card" key={s.title}>
            <div className="story-image">
              <ResponsivePhoto
                source={s.image}
                alt=""
                loading="lazy"
                sizes="(max-width: 760px) 100vw, 33vw"
              />
              <span>
                <ArrowUpRight size={17} />
              </span>
            </div>
            <div className="story-info">
              <span className="story-meta">
                <time dateTime={s.dateTime}>
                  {lang === 'ar' ? s.dateAr : s.date}
                </time>
                <i aria-hidden="true" />
                {lang === 'ar' ? s.categoryAr : s.category}
              </span>
              <h3>{lang === 'ar' ? s.ar : s.title}</h3>
              <b>
                {tr(lang, 'read')}
                <ArrowRight size={14} />
              </b>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export function Callout({ lang }) {
  return (
    <section className="callout">
      <div className="container callout-inner">
        <div>
          <span className="eyebrow gold">
            {lang === 'ar'
              ? 'منتدى ريادة الأعمال'
              : 'BUSINESS LEADERSHIP FORUM'}
          </span>
          <h2>{tr(lang, 'cta')}</h2>
          <p>{tr(lang, 'ctaSub')}</p>
        </div>
        <Link to="/opportunities" className="btn btn-gold">
          {tr(lang, 'explore')}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, sub, image, className = '' }) {
  return (
    <section className={'page-hero ' + className}>
      <div className="page-hero-image" aria-hidden="true">
        <ResponsivePhoto
          source={image || homeHeroPhoto}
          alt=""
          sizes="100vw"
          fetchPriority="high"
        />
      </div>
      <div className="page-hero-shade" />
      <div className="container page-hero-content">
        <span className="eyebrow gold">{eyebrow}</span>
        <h1>{title}</h1>
        <span className="page-hero-divider" aria-hidden="true" />
        {sub && <p>{sub}</p>}
      </div>
    </section>
  )
}

export function FilterDropdown({
  lang,
  label,
  value,
  options,
  onChange,
  className = '',
  id,
  name,
  showLabel = true,
}) {
  const [open, setOpen] = useState(false),
    [opensUp, setOpensUp] = useState(false),
    root = useRef(null),
    selected = options.find((option) => option.value === value) || options[0]
  useEffect(() => {
    const outside = (e) => {
        if (root.current && !root.current.contains(e.target)) setOpen(false)
      },
      escape = (e) => {
        if (e.key === 'Escape') setOpen(false)
      }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  const toggle = () => {
    if (!open) {
      const rect = root.current?.getBoundingClientRect(),
        required = options.length * 40 + 24
      setOpensUp(
        Boolean(
          rect &&
          window.innerHeight - rect.bottom < required &&
          rect.top > required,
        ),
      )
    }
    setOpen((value) => !value)
  }
  return (
    <div
      className={`filter-select themed-select ${className}${open ? ' is-open' : ''}${opensUp ? ' opens-up' : ''}`}
      ref={root}
    >
      {name && <input type="hidden" name={name} value={value} />}
      {showLabel && <span className="filter-label">{label}</span>}
      <button
        type="button"
        id={id}
        className="filter-select-trigger"
        aria-label={showLabel ? undefined : label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            if (!open) toggle()
          }
        }}
      >
        <span>{selected.label}</span>
        <ChevronDown size={16} />
      </button>
      {open && (
        <div className="filter-options" role="listbox" aria-label={label}>
          {options.map((option) => (
            <button
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={option.value === value ? 'selected' : ''}
              key={option.value}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
              }}
            >
              {option.label}
              {option.value === value && <Check size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Modal({
  open,
  close,
  title,
  children,
  className = '',
  eyebrow = 'BUSINESS LEADERSHIP FORUM',
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])
  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <m.div
            className={`modal-panel ${className}`}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ y: 14, opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 9, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.2 }}
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">{eyebrow}</span>
                <h2>{title}</h2>
              </div>
              <button
                className="icon-btn"
                type="button"
                aria-label="Close dialog"
                onClick={close}
              >
                <X size={18} />
              </button>
            </div>
            {children}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

export function NotFound({ lang }) {
  const ar = lang === 'ar'
  return (
    <main className={`not-found container${ar ? ' rtl' : ''}`}>
      <span className="eyebrow">
        404 · {ar ? 'الصفحة غير موجودة' : 'PAGE NOT FOUND'}
      </span>
      <h1>{ar ? 'هذه الصفحة غير موجودة' : 'This page could not be found.'}</h1>
      <p>
        {ar
          ? 'قد يكون الرابط غير صحيح أو انتقلت الصفحة.'
          : 'The link may be incorrect or the page may have moved.'}
      </p>
      <Link className="btn btn-green" to="/">
        {ar ? 'العودة إلى الرئيسية' : 'Back to home'}
        <ArrowUpRight size={16} />
      </Link>
    </main>
  )
}
