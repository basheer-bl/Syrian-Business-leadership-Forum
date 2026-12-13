import React, { useEffect } from 'react'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import { NotFound } from '../shared/siteUi.jsx'

const About = React.lazy(() => import('../pages/About.jsx'))
const Programs = React.lazy(() => import('../pages/Programs.jsx'))
const ProgramDetail = React.lazy(() =>
  import('../pages/Programs.jsx').then((module) => ({
    default: module.ProgramDetail,
  })),
)
const Opportunities = React.lazy(() =>
  import('../pages/OpportunityPages.jsx').then((module) => ({
    default: module.Opportunities,
  })),
)
const ProjectDetail = React.lazy(() =>
  import('../pages/OpportunityPages.jsx').then((module) => ({
    default: module.ProjectDetail,
  })),
)
const Network = React.lazy(() =>
  import('../pages/CommunityPages.jsx').then((module) => ({
    default: module.Network,
  })),
)
const News = React.lazy(() =>
  import('../pages/NewsPages.jsx').then((module) => ({ default: module.News })),
)
const Article = React.lazy(() =>
  import('../pages/NewsPages.jsx').then((module) => ({
    default: module.Article,
  })),
)
const EventsPage = React.lazy(() =>
  import('../pages/NewsPages.jsx').then((module) => ({
    default: module.EventsPage,
  })),
)
const EventDetail = React.lazy(() =>
  import('../pages/NewsPages.jsx').then((module) => ({
    default: module.EventDetail,
  })),
)
const Volunteer = React.lazy(() =>
  import('../pages/CommunityPages.jsx').then((module) => ({
    default: module.Volunteer,
  })),
)
const Contact = React.lazy(() =>
  import('../pages/CommunityPages.jsx').then((module) => ({
    default: module.Contact,
  })),
)
const Dashboard = React.lazy(() => import('../dashboard/DatabaseDashboard.jsx'))
const Legal = React.lazy(() => import('../pages/Legal.jsx'))

const InvestorAccess = React.lazy(
  () => import('../investor/InvestorAccess.jsx'),
)

function Loader({ lang }) {
  const isArabic = lang === 'ar'
  const reduceMotion = useReducedMotion()
  return (
    <m.div
      className="loader"
      dir={isArabic ? 'rtl' : 'ltr'}
      role="status"
      aria-label={isArabic ? 'جارٍ تحميل الموقع' : 'Loading the site'}
      exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.28 } }}
    >
      <m.div
        className="loader-lockup"
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}
      >
        <img
          src="/media/v1/seal-compact.webp"
          alt=""
          width="600"
          height="633"
        />
        <p>{isArabic ? 'منتدى ريادة الأعمال' : 'Business Leadership Forum'}</p>
        <div className="loader-rule" aria-hidden="true">
          <span />
        </div>
      </m.div>
    </m.div>
  )
}

export default function RoutesMotion({ lang }) {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
  return (
    <React.Suspense fallback={<Loader lang={lang} />}>
      <AnimatePresence mode="wait" initial={false}>
        <m.main
          key={location.pathname}
          className="page"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -9 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/programs" element={<Programs lang={lang} />} />
            <Route
              path="/programs/:id"
              element={<ProgramDetail lang={lang} />}
            />
            <Route
              path="/opportunities"
              element={<Opportunities lang={lang} />}
            />
            <Route
              path="/opportunities/:id"
              element={<ProjectDetail lang={lang} />}
            />
            <Route path="/network" element={<Network lang={lang} />} />
            <Route path="/news" element={<News lang={lang} />} />
            <Route path="/news/:id" element={<Article lang={lang} />} />
            <Route path="/events" element={<EventsPage lang={lang} />} />
            <Route path="/events/:id" element={<EventDetail lang={lang} />} />
            <Route path="/volunteer" element={<Volunteer lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/dashboard" element={<Dashboard lang={lang} />} />
            <Route
              path="/investor/*"
              element={
                <React.Suspense
                  fallback={
                    <div className="container section-pad" role="status">
                      {lang === 'ar'
                        ? 'جارٍ تحميل مساحة المستثمر…'
                        : 'Loading the investor workspace…'}
                    </div>
                  }
                >
                  <InvestorAccess lang={lang} />
                </React.Suspense>
              }
            />
            <Route
              path="/privacy"
              element={<Legal lang={lang} kind="privacy" />}
            />
            <Route path="/terms" element={<Legal lang={lang} kind="terms" />} />
            <Route path="*" element={<NotFound lang={lang} />} />
          </Routes>
        </m.main>
      </AnimatePresence>
    </React.Suspense>
  )
}
