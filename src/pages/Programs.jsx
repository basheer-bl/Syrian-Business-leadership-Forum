import HomeBackground, {
  useHomeBackgroundMode,
} from '../shared/HomeBackground.jsx'
import { useReducedMotion } from 'framer-motion'
import { PageHero, ProgramCard, Callout } from '../shared/siteUi.jsx'
import { tr } from '../shared/siteCopy.js'
import { useContent, ContentState } from '../shared/useContent.jsx'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Programs({ lang }) {
  const programState = useContent('programs')
  const programsData = programState.items
  const programImages = programsData.map((program) => program.image)
  const autoBackground = useHomeBackgroundMode()
  const reduceMotion = useReducedMotion()
  return (
    <main className={`programs-page${lang === 'ar' ? ' rtl' : ''}`}>
      <PageHero
        eyebrow={lang === 'ar' ? 'دعم عملي' : 'PRACTICAL SUPPORT'}
        title={tr(lang, 'programTitle')}
        sub={tr(lang, 'programSub')}
        image="/media/v1/workspace-1600.webp"
      />
      <section className="section-pad programs-section programs-page-section">
        {autoBackground && (
          <HomeBackground images={programImages} enabled={!reduceMotion} />
        )}
        <div className="container">
          <div className="programs-page-heading">
            <span className="eyebrow">
              {lang === 'ar' ? 'البرامج' : 'PROGRAMS'}
            </span>
            <h2>
              {lang === 'ar'
                ? 'دعم لكل مرحلة من مراحل النمو'
                : 'Support for every stage of growth'}
            </h2>
            <span className="about-rule" />
            <p>
              {lang === 'ar'
                ? 'دعم عملي يواكب احتياجات المنشآت في مراحل نموها.'
                : 'Practical support shaped around the needs of businesses as they grow.'}
            </p>
          </div>
          <ContentState state={programState} lang={lang} />
          <div className="program-grid full-programs">
            {programsData.map((p, i) => (
              <ProgramCard
                key={p.title}
                item={p}
                lang={lang}
                index={i}
                href={`/programs/${p.id}`}
                coverImage={p.image}
                actionLabel={
                  lang === 'ar'
                    ? 'استفسر عن البرنامج'
                    : 'Ask about this program'
                }
              />
            ))}
          </div>
          <div className="program-note">
            <span className="eyebrow">
              {lang === 'ar' ? 'الخطوة التالية' : 'YOUR NEXT STEP'}
            </span>
            <h2>
              {lang === 'ar'
                ? 'لنعثر على الدعم المناسب'
                : 'Let’s find the right support'}
            </h2>
            <p>
              {lang === 'ar'
                ? 'تواصل مع فريق المنتدى لمعرفة شروط المشاركة والمواعيد والخطوة التالية المناسبة.'
                : 'Contact the forum team to discuss eligibility, timing and the right next step for your business.'}
            </p>
            <Link className="btn btn-green" to="/contact">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact us'}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </main>
  )
}

export function ProgramDetail({ lang }) {
  const programState = useContent('programs')
  const { id } = useParams(),
    p = programState.items.find((item) => item.id === id),
    Icon = p?.icon
  if (!p)
    return (
      <section className="section-pad container">
        <ContentState state={{ ...programState, items: [] }} lang={lang} />
      </section>
    )
  return (
    <>
      <PageHero
        eyebrow={lang === 'ar' ? 'البرامج' : 'PROGRAMS'}
        title={lang === 'ar' ? p.ar : p.title}
        sub={lang === 'ar' ? p.descAr : p.desc}
        image="/media/v1/workspace-1600.webp"
      />
      <section className="section-pad">
        <div className="container program-detail">
          <div className="program-detail-copy">
            <span className="eyebrow">
              {lang === 'ar' ? 'عن البرنامج' : 'ABOUT THIS PROGRAM'}
            </span>
            <h2>
              {lang === 'ar'
                ? 'دعم عملي لخطوتك القادمة'
                : 'Practical support for your next step'}
            </h2>
            <p>{lang === 'ar' ? p.descAr : p.desc}</p>
            {(lang === 'ar' ? p.bodyAr : p.body)
              .split('\n')
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            <p>
              {lang === 'ar'
                ? 'تختلف شروط المشاركة والمواعيد حسب البرنامج. تواصل مع فريق المنتدى لمعرفة التفاصيل والخطوة المناسبة لك.'
                : 'Eligibility and timing vary by program. Contact the forum team to discuss the details and identify the right next step.'}
            </p>
            <Link className="btn btn-green" to="/contact">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact us'}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <aside className="program-detail-card">
            <Icon size={28} />
            <span className="eyebrow">
              {lang === 'ar' ? 'البرنامج' : 'THE PROGRAM'}
            </span>
            <h3>{lang === 'ar' ? p.ar : p.title}</h3>
            <p>{lang === 'ar' ? p.descAr : p.desc}</p>
            <Link className="under-link" to="/programs">
              {lang === 'ar' ? 'العودة إلى البرامج' : 'Back to programs'}
              <ArrowUpRight size={15} />
            </Link>
          </aside>
        </div>
      </section>
      <Callout lang={lang} />
    </>
  )
}
