import { ResponsivePhoto, photoAtSize } from '../shared/sitePhotos.jsx'
import HomeBackground, {
  useHomeBackgroundMode,
} from '../shared/HomeBackground.jsx'
import { useReducedMotion } from 'framer-motion'
import { useContent, featured, ContentState } from '../shared/useContent.jsx'
import {
  PageHero,
  SectionHead,
  StoryGrid,
  EventCard,
  Callout,
} from '../shared/siteUi.jsx'
import { tr } from '../shared/siteCopy.js'
import { useParams, Link } from 'react-router-dom'
import {
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Check,
  ArrowUpRight,
} from 'lucide-react'
import { useState } from 'react'
import { useSubmission, SubmissionError } from '../shared/useSubmission.jsx'

export function News({ lang }) {
  const ar = lang === 'ar'
  const autoBackground = useHomeBackgroundMode()
  const reduceMotion = useReducedMotion()
  const eventState = useContent('events')
  const storyState = useContent('articles')
  const stories = storyState.items
  const featuredEvents = featured(eventState.items)

  return (
    <>
      <PageHero
        eyebrow={ar ? 'الأخبار والتحليلات' : 'NEWS & INSIGHTS'}
        title={tr(lang, 'newsTitle')}
        sub={tr(lang, 'newsSub')}
        image="/media/v1/community-1600.webp"
        className="news-events-page-hero"
      />
      <section className="section-pad stories-section news-archive-section">
        {autoBackground && (
          <HomeBackground
            images={stories.map((story) => story.image)}
            enabled={!reduceMotion}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow={ar ? 'من مجتمع الأعمال' : 'FROM THE BUSINESS COMMUNITY'}
            title={ar ? 'أحدث الأخبار' : 'Latest stories'}
            sub={
              ar
                ? 'قصص ورؤى من الأشخاص والأعمال الذين يساهمون في رسم ملامح المرحلة القادمة.'
                : 'Stories and perspectives from the people and businesses shaping what comes next.'
            }
          />
          <ContentState state={storyState} lang={lang} />
          <StoryGrid lang={lang} entries={stories} />
        </div>
      </section>
      <section className="section-pad events-section news-events-section">
        {autoBackground && (
          <HomeBackground
            images={featuredEvents.map((event) =>
              photoAtSize(event.image, 1100),
            )}
            enabled={!reduceMotion}
          />
        )}
        <div className="container">
          <SectionHead
            eyebrow={ar ? 'لقاءات المنتدى' : 'BLF GATHERINGS'}
            title={tr(lang, 'events')}
            sub={tr(lang, 'eventsSub')}
          />
          <ContentState
            state={{ ...eventState, items: featuredEvents }}
            lang={lang}
          />
          <div className="event-grid">
            {featuredEvents.map((event) => (
              <EventCard key={event.title} event={event} lang={lang} />
            ))}
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </>
  )
}

export function Article({ lang }) {
  const { id } = useParams()
  const storyState = useContent('articles')
  const s = storyState.items.find((item) => item.id === id)
  const ar = lang === 'ar'
  if (!s)
    return (
      <section className="section-pad container">
        <ContentState state={{ ...storyState, items: [] }} lang={lang} />
      </section>
    )
  return (
    <>
      <div className="breadcrumbs container">
        <Link to="/">{tr(lang, 'nav')[0]}</Link>
        <ChevronRight size={14} />
        <Link to="/news">{tr(lang, 'eventsLabel')}</Link>
      </div>
      <article className={'article-page container' + (ar ? ' rtl' : '')}>
        <div className="article-title">
          <span className="eyebrow">
            <time dateTime={s.dateTime}>{ar ? s.dateAr : s.date}</time>
            &nbsp;·&nbsp;{ar ? s.categoryAr : s.category}
          </span>
          <h1>{ar ? s.ar : s.title}</h1>
          <p>{ar ? s.summaryAr : s.summary}</p>
        </div>
        <ResponsivePhoto
          className="article-image"
          source={s.image}
          alt={ar ? s.ar : s.title}
          sizes="(max-width: 1200px) 100vw, 1200px"
          fetchPriority="high"
        />
        <div className="article-body">
          {(ar ? s.bodyAr : s.body)
            .split('\n')
            .filter(Boolean)
            .map((paragraph, index) => (
              <p className={index === 0 ? 'large-copy' : undefined} key={index}>
                {paragraph}
              </p>
            ))}
          <Link className="btn btn-green article-return-button" to="/news">
            {ar ? (
              <>
                <ArrowRight size={15} />
                <span>العودة إلى الأخبار</span>
              </>
            ) : (
              <>
                <span>Back to the news</span>
                <ArrowLeft size={15} />
              </>
            )}
          </Link>
        </div>
      </article>
      <Callout lang={lang} />
    </>
  )
}

export function EventsPage({ lang }) {
  const eventState = useContent('events')
  const events = eventState.items
  const ar = lang === 'ar'
  return (
    <>
      <PageHero
        eyebrow={ar ? 'الفعاليات ولقاءات الأعمال' : 'EVENTS & GATHERINGS'}
        title={tr(lang, 'events')}
        sub={tr(lang, 'eventsSub')}
        image={events[0]?.image || '/media/v1/conference-1600.webp'}
        className="news-events-page-hero"
      />
      <section className="section-pad events-section events-archive-section">
        <div className="container">
          <SectionHead
            eyebrow={ar ? 'قريباً' : 'COMING UP'}
            title={ar ? 'اللقاءات القادمة' : 'Upcoming gatherings'}
            sub={
              ar
                ? 'احفظ موعدك وانضم إلى مجتمع الأعمال للحوار وتبادل الخبرات.'
                : 'Save your place and join the business community to connect and exchange ideas.'
            }
          />
          <ContentState state={eventState} lang={lang} />
          <div className="event-grid event-archive-grid">
            {events.map((e) => (
              <EventCard key={e.title} event={e} lang={lang} />
            ))}
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </>
  )
}

export function EventDetail({ lang }) {
  const { id } = useParams()
  const eventState = useContent('events')
  const event = eventState.items.find((item) => item.id === id)
  const ar = lang === 'ar'
  const [sent, setSent] = useState(false)
  const submission = useSubmission('event_registration', lang)
  if (!event && eventState.loading)
    return (
      <section className="section-pad container">
        <ContentState state={eventState} lang={lang} />
      </section>
    )
  if (!event)
    return (
      <section className="section-pad">
        <div className="container not-found">
          <h1>{ar ? 'الفعالية غير موجودة' : 'Event not found'}</h1>
          <Link className="btn btn-green" to="/events">
            {tr(lang, 'allEvents')}
          </Link>
        </div>
      </section>
    )
  const eventTitle = ar ? event.ar : event.title
  return (
    <>
      <PageHero
        eyebrow={ar ? 'تفاصيل الفعالية' : 'EVENT DETAILS'}
        title={eventTitle}
        sub={
          ar
            ? 'انضم إلى مجتمع الأعمال السوري للقاء وتبادل الخبرات وبناء فرص جديدة.'
            : 'Join Syria’s business community to meet, exchange ideas and build new opportunities.'
        }
        image={event.image}
      />
      <section className="section-pad event-detail-section">
        <div className="container">
          <div className="event-detail-grid">
            <div className="event-detail-copy">
              <span className="eyebrow gold">
                {ar ? 'عن الفعالية' : 'ABOUT THE EVENT'}
              </span>
              <h2>
                {ar
                  ? 'لقاء يفتح آفاقاً جديدة'
                  : 'A gathering for new connections'}
              </h2>
              <p>{ar ? event.descriptionAr : event.description}</p>
              <p>
                {ar
                  ? 'سجّل اهتمامك وسيشارك فريق المنتدى معك تفاصيل المشاركة والتحديثات المتعلقة بالفعالية.'
                  : 'Register your interest and the BLF team will share participation details and event updates with you.'}
              </p>
              <div className="event-facts">
                <div>
                  <small>{ar ? 'التاريخ' : 'DATE'}</small>
                  <b>
                    <time dateTime={event.dateTime}>
                      {event.date} {ar ? event.monthAr : event.month}{' '}
                      {event.year}
                    </time>
                  </b>
                </div>
                <div>
                  <small>{ar ? 'المكان' : 'LOCATION'}</small>
                  <b>{ar ? event.locationAr : event.location}</b>
                </div>
                <div>
                  <small>{ar ? 'طريقة الحضور' : 'FORMAT'}</small>
                  <b>
                    {ar ? event.formatAr : event.format}
                    {event.time && (
                      <span> · {ar ? event.timeAr : event.time}</span>
                    )}
                  </b>
                </div>
              </div>
            </div>
            <aside className="event-register-card" id="register">
              <span className="eyebrow">{ar ? 'التسجيل' : 'REGISTRATION'}</span>
              <h2>{ar ? 'سجّل اهتمامك' : 'Register your interest'}</h2>
              <p>
                {ar
                  ? 'املأ بياناتك ليتمكن فريق المنتدى من إرسال التفاصيل إليك.'
                  : 'Share your details and the forum team will follow up with event information.'}
              </p>
              {sent ? (
                <div className="form-success">
                  <div>
                    <Check size={23} />
                  </div>
                  <h3>{ar ? 'تم تسجيل اهتمامك' : 'Interest registered'}</h3>
                  <p>
                    {ar
                      ? 'شكراً لاهتمامك. سيتواصل معك فريق المنتدى بشأن الفعالية.'
                      : 'Thank you. The BLF team will follow up about this event.'}
                  </p>
                </div>
              ) : (
                <form
                  className="membership-form"
                  onSubmit={async (e) => {
                    e.preventDefault()
                    if (
                      await submission.submit(e.currentTarget, {
                        eventId: event.databaseId,
                      })
                    )
                      setSent(true)
                  }}
                >
                  <SubmissionError message={submission.error} />
                  <label>
                    {tr(lang, 'name')}
                    <input name="name" autoComplete="name" required />
                  </label>
                  <label>
                    {tr(lang, 'email')}
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label>
                    {tr(lang, 'company')}
                    <input name="company" autoComplete="organization" />
                  </label>
                  <label>
                    {ar
                      ? 'ما الذي تود معرفته؟'
                      : 'Anything you would like us to know?'}
                    <textarea name="message" rows="3" />
                  </label>
                  <button className="btn btn-green full" type="submit">
                    {ar ? 'إرسال طلب التسجيل' : 'Submit registration'}
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              )}
            </aside>
            <Link className="btn btn-green event-back-button" to="/events">
              {ar ? (
                <>
                  <span>العودة إلى الفعاليات</span>
                  <ArrowRight size={16} />
                </>
              ) : (
                <>
                  <span>Back to events</span>
                  <ArrowLeft size={16} />
                </>
              )}
            </Link>
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </>
  )
}
