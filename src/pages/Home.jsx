import {
  clearSectionBackground,
  showSectionBackground,
} from '../shared/sectionBackgrounds.js'
import {
  ResponsivePhoto,
  photoAtSize,
  homeHeroPhoto,
} from '../shared/sitePhotos.jsx'
import React, { useState, useRef, useEffect } from 'react'
import HomeBackground, {
  useHomeBackgroundMode,
} from '../shared/HomeBackground.jsx'
import { m, useReducedMotion } from 'framer-motion'
import {
  Reveal,
  SectionHead,
  ProjectCard,
  ProgramCard,
  EventCard,
  StoryGrid,
  Callout,
} from '../shared/siteUi.jsx'
import { tr } from '../shared/siteCopy.js'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, ArrowDown } from 'lucide-react'
import { sectorImages } from '../shared/siteData.js'
import { useContent, featured, ContentState } from '../shared/useContent.jsx'

function IntroGrid({ lang, autoBackground, playBackgrounds }) {
  const [backgroundImage, setBackgroundImage] = useState(null),
    [incomingImage, setIncomingImage] = useState(null),
    [fadingOut, setFadingOut] = useState(false)
  const sectionRef = useRef(null)
  const resetTimer = useRef(null)
  const resetBackground = () => {
    if (autoBackground) return
    window.clearTimeout(resetTimer.current)
    setFadingOut(true)
    resetTimer.current = window.setTimeout(() => {
      setIncomingImage(null)
      setBackgroundImage(null)
      setFadingOut(false)
    }, 560)
  }
  const changeImage = (image) => {
    if (autoBackground) return
    window.clearTimeout(resetTimer.current)
    setFadingOut(false)
    if (image !== backgroundImage) setIncomingImage(image)
  }
  const leaveCard = (e) => {
    const grid = e.currentTarget.closest('.concept-grid')
    const nextCard =
      e.relatedTarget instanceof Element &&
      e.relatedTarget.closest('.concept-card')
    if (!nextCard || !grid?.contains(nextCard)) resetBackground()
  }
  useEffect(() => () => window.clearTimeout(resetTimer.current), [])
  useEffect(() => {
    const section = sectionRef.current
    if (!section || autoBackground) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && (backgroundImage || incomingImage))
          resetBackground()
      },
      { threshold: 0.08 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [backgroundImage, incomingImage, autoBackground])
  const items =
    lang === 'ar'
      ? [
          ['منصة الأعمال', 'المنتدى', 'رؤية سورية مشتركة'],
          ['الوصول إلى المشاريع', 'الفرص', 'استثمارات قابلة للنمو'],
          ['دعم الشركات', 'البرامج', 'تطوير عملي للأعمال'],
          ['مجتمع القيادة', 'شبكة الأعمال', 'سوريا والاغتراب'],
          ['لقاءات هادفة', 'الفعاليات', 'تواصل يصنع الأثر'],
          ['معرفة السوق', 'الأفكار', 'رؤى من مجتمع الأعمال'],
        ]
      : [
          ['BUSINESS PLATFORM', 'THE FORUM', 'One shared Syrian vision'],
          ['PROJECT ACCESS', 'OPPORTUNITIES', 'Investment built to grow'],
          ['BUSINESS SUPPORT', 'PROGRAMS', 'Practical paths forward'],
          ['LEADERSHIP COMMUNITY', 'THE NETWORK', 'Syria and the diaspora'],
          ['PURPOSEFUL GATHERINGS', 'EVENTS', 'Connections that matter'],
          ['MARKET KNOWLEDGE', 'INSIGHTS', 'Ideas from business leaders'],
        ]
  const images = [
    '/media/v1/community-1100.webp',
    '/media/v1/buildings-1100.webp',
    '/media/v1/factory-1100.webp',
    '/media/v1/network-1100.webp',
    '/media/v1/gathering-1100.webp',
    '/media/v1/workspace-1100.webp',
  ]
  const statement =
    lang === 'ar'
      ? 'منتدى واحد. مسارات متعددة. مستقبل مشترك.'
      : 'ONE FORUM. MANY PATHS. SHARED FUTURE.'
  const pillars =
    lang === 'ar'
      ? 'أفكار. فرص. أشخاص. شراكات.'
      : 'IDEAS. OPPORTUNITIES. PEOPLE. PARTNERSHIPS.'
  return (
    <section
      ref={sectionRef}
      className={`intro-section intro-concept${!autoBackground && (backgroundImage || incomingImage) ? ' has-image' : ''}${!autoBackground && fadingOut ? ' image-fading-out' : ''}`}
      id="intro"
      onMouseLeave={resetBackground}
    >
      {autoBackground && (
        <HomeBackground images={images} enabled={playBackgrounds} />
      )}
      <>
        {!autoBackground && backgroundImage && (
          <div
            className="concept-background"
            style={{
              backgroundImage: `linear-gradient(rgba(7,31,23,.84),rgba(7,31,23,.84)),url(${backgroundImage})`,
            }}
          />
        )}
        {!autoBackground && incomingImage && (
          <m.div
            key={incomingImage}
            className="concept-background concept-background-incoming"
            style={{
              backgroundImage: `linear-gradient(rgba(7,31,23,.84),rgba(7,31,23,.84)),url(${incomingImage})`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.48, ease: 'easeInOut' }}
            onAnimationComplete={() => {
              setBackgroundImage(incomingImage)
              setIncomingImage(null)
            }}
          />
        )}
      </>
      <div className="container concept-layout">
        <Reveal className="concept-statement">
          <h2>{statement}</h2>
          <i />
          <span>{pillars}</span>
        </Reveal>
        <div className="concept-main">
          <Reveal className="concept-copy">
            <p>{tr(lang, 'homeAboutText')}</p>
            <p>{tr(lang, 'networkDesc')}</p>
          </Reveal>
          <div className="concept-grid">
            {items.map(([label, title, sub], i) => (
              <Link
                className="concept-card"
                key={title}
                onMouseEnter={() => changeImage(images[i])}
                onMouseLeave={leaveCard}
                onFocus={() => changeImage(images[i])}
                to={
                  i === 0
                    ? '/about'
                    : i === 1
                      ? '/opportunities'
                      : i === 2
                        ? '/programs'
                        : i === 3
                          ? '/network'
                          : i === 4
                            ? '/events'
                            : '/news'
                }
              >
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{sub}</p>
                <ArrowUpRight className="concept-arrow" size={19} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const mobileSectorImages = sectorImages.map((image) => photoAtSize(image, 1100))

function HomeSectionLink({ to, children }) {
  return (
    <Link className="text-link home-section-link" to={to}>
      <span>{children}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  )
}

export default function Home({ lang }) {
  const autoBackground = useHomeBackgroundMode()
  const reduceMotion = useReducedMotion()
  const playBackgrounds = autoBackground && !reduceMotion
  const projectState = useContent('opportunities', true)
  const programState = useContent('programs', true)
  const eventState = useContent('events', true)
  const storyState = useContent('articles', true)
  const featuredProjects = featured(projectState.items)
  const featuredPrograms = featured(programState.items)
  const featuredEvents = featured(eventState.items)
  const featuredStories = featured(storyState.items)
  const [sectorHover, setSectorHover] = useState(0)
  const showSectorImage = ({ currentTarget }, index) => {
    showSectionBackground(
      currentTarget,
      currentTarget.closest('.sector-band'),
      'sector',
      sectorImages[index],
    )
  }
  const leaveSectorImage = ({ currentTarget, relatedTarget }) => {
    if (autoBackground) return
    const nextCard =
      relatedTarget instanceof Element && relatedTarget.closest('.sector-card')
    if (nextCard && currentTarget.closest('.sector-list')?.contains(nextCard))
      return
    clearSectionBackground(currentTarget.closest('.sector-band'), 'sector')
  }
  return (
    <>
      <section className="hero">
        <div className="hero-image" aria-hidden="true">
          <ResponsivePhoto
            source={homeHeroPhoto}
            alt=""
            sizes="100vw"
            fetchPriority="high"
          />
        </div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow gold">
              <i /> {tr(lang, 'heroEyebrow')}
            </span>
            <h1>
              {tr(lang, 'heroTitle')
                .split('\n')
                .map((x, i) => (
                  <React.Fragment key={x}>
                    {i > 0 && <br />}
                    {x}
                  </React.Fragment>
                ))}
            </h1>
            <p>{tr(lang, 'heroDesc')}</p>
            <div className="hero-buttons">
              <Link to="/opportunities" className="btn btn-gold">
                {tr(lang, 'explore')}
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/about" className="btn btn-glass">
                {tr(lang, 'learn')}
                <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="note-mark">
                <i />
                <i />
                <i />
              </span>
              <span>{tr(lang, 'proof')}</span>
            </div>
          </div>
          <div className="hero-logo-showcase" aria-hidden="true">
            <img src="/media/v1/seal-hero.webp" alt="" />
          </div>
          <div className="hero-aside">
            <span>BLF&nbsp; / &nbsp;01</span>
            <span>
              {lang === 'ar'
                ? 'منتدى ريادة الأعمال'
                : 'BUSINESS LEADERSHIP FORUM'}
            </span>
            <span className="aside-line" />
          </div>
        </div>
        <Link to="#intro" className="scroll-hint">
          <span>{lang === 'ar' ? 'اكتشف المزيد' : 'Scroll to discover'}</span>
          <ArrowDown size={14} />
        </Link>
      </section>
      <IntroGrid
        lang={lang}
        autoBackground={autoBackground}
        playBackgrounds={playBackgrounds}
      />
      <section className="section-pad opportunity-section home-section-with-link">
        {autoBackground && (
          <HomeBackground
            images={featuredProjects.map((project) => project.image)}
            enabled={playBackgrounds}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow="02 — MARKETPLACE"
            title={tr(lang, 'opportunities')}
            sub={tr(lang, 'opSub')}
            link={tr(lang, 'viewAll')}
          />
          <ContentState
            state={{ ...projectState, items: featuredProjects }}
            lang={lang}
          />
          <div className="project-grid">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <ProjectCard
                  project={p}
                  lang={lang}
                  hoverBackground={!autoBackground}
                />
              </Reveal>
            ))}
          </div>
          <HomeSectionLink to="/opportunities">
            {tr(lang, 'viewAll')}
          </HomeSectionLink>
        </div>
      </section>
      <section className="sector-band">
        {autoBackground && (
          <HomeBackground
            images={mobileSectorImages}
            enabled={playBackgrounds}
          />
        )}

        <div className="sector-backdrop" />
        <div className="sector-overlay" />
        <div className="container sector-layout">
          <div>
            <span className="eyebrow gold">03 — OPPORTUNITY AREAS</span>
            <h2>{tr(lang, 'sectors')}</h2>
            <p>{tr(lang, 'sectorsText')}</p>
          </div>
          <div className="sector-list">
            {(lang === 'ar'
              ? [
                  'التعدين والمعادن',
                  'النفط والطاقة',
                  'الصناعة والتصنيع',
                  'العقارات والبنية التحتية',
                  'التجارة وسلاسل الإمداد',
                ]
              : [
                  'Mining & minerals',
                  'Oil & energy',
                  'Manufacturing',
                  'Real estate & infrastructure',
                  'Trade & supply chains',
                ]
            ).map((s, i) => (
              <Link
                to="/opportunities"
                key={s}
                className={
                  !autoBackground && sectorHover === i
                    ? 'sector-card active'
                    : 'sector-card'
                }
                onMouseEnter={(event) => {
                  if (!autoBackground) {
                    setSectorHover(i)
                    showSectorImage(event, i)
                  }
                }}
                onMouseLeave={leaveSectorImage}
                onFocus={(event) => {
                  if (!autoBackground) {
                    setSectorHover(i)
                    showSectorImage(event, i)
                  }
                }}
                onBlur={leaveSectorImage}
              >
                <span>0{i + 1}</span>
                <b>{s}</b>
                <ArrowUpRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad programs-section home-section-with-link">
        {autoBackground && (
          <HomeBackground
            images={featuredPrograms.map((program) => program.image)}
            enabled={playBackgrounds}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow="04 — PROGRAMS"
            title={tr(lang, 'programs')}
            sub={tr(lang, 'programSub')}
            link={tr(lang, 'viewPrograms')}
            href="/programs"
          />
          <ContentState
            state={{ ...programState, items: featuredPrograms }}
            lang={lang}
          />
          <div className="program-grid">
            {featuredPrograms.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <ProgramCard
                  item={p}
                  lang={lang}
                  index={i}
                  coverImage={p.image}
                  href={`/programs/${p.id}`}
                />
              </Reveal>
            ))}
          </div>
          <HomeSectionLink to="/programs">
            {tr(lang, 'viewPrograms')}
          </HomeSectionLink>
        </div>
      </section>
      <section className="network-band">
        <div className="network-photo" aria-hidden="true">
          <ResponsivePhoto
            source="/media/v1/network-1100.webp"
            sizes="100vw"
            alt=""
            loading="lazy"
          />
        </div>
        <div className="network-tint" />
        <div className="container network-content">
          <Reveal>
            <span className="eyebrow gold">
              {lang === 'ar' ? '05 — شبكة الأعمال' : '05 — BUSINESS NETWORK'}
            </span>
            <h2>{tr(lang, 'network')}</h2>
            <p>{tr(lang, 'networkDesc')}</p>
            <Link className="btn btn-gold" to="/network">
              {tr(lang, 'apply')}
              <ArrowUpRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section-pad events-section home-section-with-link">
        {autoBackground && (
          <HomeBackground
            images={featuredEvents.map((event) =>
              photoAtSize(event.image, 1100),
            )}
            enabled={playBackgrounds}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow={lang === 'ar' ? '06 — الفعاليات' : '06 — GATHERINGS'}
            title={tr(lang, 'events')}
            sub={tr(lang, 'eventsSub')}
            link={tr(lang, 'allEvents')}
            href="/events"
          />
          <ContentState
            state={{ ...eventState, items: featuredEvents }}
            lang={lang}
          />
          <div className="event-grid">
            {featuredEvents.map((e, i) => (
              <EventCard key={e.title} event={e} lang={lang} index={i} />
            ))}
          </div>
          <HomeSectionLink to="/events">
            {tr(lang, 'allEvents')}
          </HomeSectionLink>
        </div>
      </section>
      <section className="section-pad stories-section home-section-with-link">
        {autoBackground && (
          <HomeBackground
            images={featuredStories.map((story) => story.image)}
            enabled={playBackgrounds}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow={lang === 'ar' ? '07 — الأخبار' : '07 — JOURNAL'}
            title={tr(lang, 'latest')}
            sub={tr(lang, 'newsSub')}
            link={lang === 'ar' ? 'تصفح جميع الأخبار' : tr(lang, 'read')}
            href="/news"
          />
          <ContentState
            state={{ ...storyState, items: featuredStories }}
            lang={lang}
          />
          <StoryGrid lang={lang} entries={featuredStories} />
          <HomeSectionLink to="/news">
            {lang === 'ar' ? 'تصفح جميع الأخبار' : 'View all news'}
          </HomeSectionLink>
        </div>
      </section>
      <Callout lang={lang} />
    </>
  )
}
