import { ResponsivePhoto } from '../shared/sitePhotos.jsx'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bookmark,
  ClipboardList,
  Mail,
  MapPin,
  UserRound,
} from 'lucide-react'
import { useContent, ContentState } from '../shared/useContent.jsx'
import { supabase } from './investorAuth.js'
import './InvestorWorkspace.css'

const copy = {
  en: {
    workspace: 'Investor workspace',
    title: 'Track your next opportunity',
    intro:
      'Explore projects, find out how to request a study, and connect with the forum team.',
    browse: 'Explore opportunities',
    overview: 'Workspace overview',
    preview: 'The figures below are sample data.',
    signedIn: 'Signed in as',
    signOut: 'Sign out',
    signOutError: 'Couldn’t sign out. Please try again.',
    saved: 'Saved opportunities',
    requests: 'My requests',
    profile: 'Profile completion',
    requestHelp: 'Ask about a request',
    accountHelp: 'Get account help',
    projects: 'Recent opportunities',
    allProjects: 'View all opportunities',
    open: 'Open for interest',
    comingSoon: 'Coming soon',
    projectLink: 'View opportunity',
    help: 'Need help with an opportunity?',
    helpCopy:
      'If you’re asking about a project or a feasibility study, include the project name or reference so we can help.',
    contact: 'Contact us',
  },
  ar: {
    workspace: 'مساحة المستثمر',
    title: 'تابع فرصك وخطوتك التالية',
    intro:
      'استكشف المشاريع، وتعرّف على طريقة طلب دراسة جدوى، وتواصل مع فريق المنتدى.',
    browse: 'استكشف الفرص',
    overview: 'نظرة عامة',
    preview: 'الأرقام أدناه بيانات توضيحية.',
    signedIn: 'حسابك',
    signOut: 'تسجيل الخروج',
    signOutError: 'تعذّر تسجيل الخروج. حاول مجدداً.',
    saved: 'الفرص المحفوظة',
    requests: 'طلباتي',
    profile: 'اكتمال الملف الشخصي',
    requestHelp: 'استفسر عن طلب',
    accountHelp: 'مساعدة بخصوص الحساب',
    projects: 'أحدث الفرص الاستثمارية',
    allProjects: 'عرض جميع الفرص',
    open: 'متاح للاستثمار',
    comingSoon: 'قريباً',
    projectLink: 'عرض الفرصة',
    help: 'هل تحتاج إلى مساعدة بخصوص فرصة؟',
    helpCopy:
      'إذا كان استفسارك عن مشروع أو دراسة جدوى، اذكر اسم المشروع أو رقمه المرجعي لنتمكّن من مساعدتك.',
    contact: 'تواصل معنا',
  },
}

function WorkspaceLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={className}>
      <span>{children}</span>
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  )
}

function OpportunityCard({ project, ar, t }) {
  const title = ar ? project.ar : project.en
  const titleId = 'workspace-project-' + project.id

  return (
    <article className="investor-project">
      <Link to={'/opportunities/' + project.id} aria-labelledby={titleId}>
        <div className="investor-project-image">
          <ResponsivePhoto
            source={project.image}
            alt=""
            loading="lazy"
            sizes="(max-width: 680px) 100vw, 40vw"
          />
          <span className="investor-project-status">
            {project.status === 'Open' ? t.open : t.comingSoon}
          </span>
        </div>
        <div className="investor-project-body">
          <small>{ar ? project.sectorAr : project.sector}</small>
          <h3 id={titleId}>{title}</h3>
          <p>
            <MapPin size={15} aria-hidden="true" />
            {ar ? project.placeAr : project.place}
          </p>
        </div>
        <div className="investor-project-footer">
          <bdi dir="ltr">{project.id}</bdi>
          <span>
            {t.projectLink}
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  )
}

export default function InvestorWorkspace({ lang, user, onSignOut }) {
  const projectState = useContent('opportunities')
  const recentProjects = projectState.items.slice(0, 3)
  const ar = lang === 'ar'
  const t = ar ? copy.ar : copy.en
  const [leaving, setLeaving] = useState(false)
  const [signOutError, setSignOutError] = useState(false)
  const [profile, setProfile] = useState({
    full_name: '',
    company: '',
    phone: '',
    location: '',
  })
  const [accountCounts, setAccountCounts] = useState(null)
  const [profileStatus, setProfileStatus] = useState('')
  const [savingProfile, setSavingProfile] = useState(false)

  useEffect(() => {
    let active = true
    async function loadAccount() {
      const [profileResult, savedResult, requestsResult] = await Promise.all([
        supabase
          .from('investor_profiles')
          .select('full_name,company,phone,location')
          .eq('user_id', user.id)
          .maybeSingle(),
        supabase
          .from('saved_opportunities')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),
        supabase
          .from('form_submissions')
          .select('*', { count: 'exact', head: true })
          .eq('user_id', user.id),
      ])
      if (!active) return
      if (profileResult.error || savedResult.error || requestsResult.error) {
        setProfileStatus('loadError')
        return
      }
      setProfile(
        profileResult.data ?? {
          full_name: user.user_metadata?.full_name ?? '',
          company: '',
          phone: '',
          location: '',
        },
      )
      setAccountCounts({
        saved: savedResult.count ?? 0,
        requests: requestsResult.count ?? 0,
      })
    }
    loadAccount().catch(() => {
      if (active) setProfileStatus('loadError')
    })
    return () => {
      active = false
    }
  }, [user.id])

  async function saveProfile(event) {
    event.preventDefault()
    setSavingProfile(true)
    setProfileStatus('')
    try {
      const { error } = await supabase.from('investor_profiles').upsert({
        user_id: user.id,
        ...Object.fromEntries(
          Object.entries(profile).map(([key, value]) => [key, value.trim()]),
        ),
      })
      if (error) throw error
      setProfileStatus('saved')
    } catch {
      setProfileStatus('saveError')
    } finally {
      setSavingProfile(false)
    }
  }
  const stats = [
    {
      Icon: Bookmark,
      title: t.saved,
      value: accountCounts?.saved ?? '—',
      path: '/opportunities',
      action: t.browse,
    },
    {
      Icon: ClipboardList,
      title: t.requests,
      value: accountCounts?.requests ?? '—',
      path: '/contact',
      action: t.requestHelp,
    },
    {
      Icon: UserRound,
      title: t.profile,
      value: accountCounts
        ? Math.round(
            (Object.values(profile).filter((value) => value.trim()).length /
              4) *
              100,
          ) + '%'
        : '—',
      path: '#investor-profile',
      action: ar ? 'تعديل الملف' : 'Edit profile',
    },
  ]

  async function signOut() {
    setLeaving(true)
    setSignOutError(false)
    try {
      const { error } = await onSignOut()
      if (error) setSignOutError(true)
    } catch {
      setSignOutError(true)
    } finally {
      setLeaving(false)
    }
  }

  return (
    <div className="investor-page">
      <header className="investor-head">
        <div className="container investor-head-inner">
          <div className="investor-head-copy">
            <p className="eyebrow">{t.workspace}</p>
            <h1>{t.title}</h1>
            <span className="investor-divider" aria-hidden="true" />
            <p>{t.intro}</p>
          </div>
          <WorkspaceLink
            to="/opportunities"
            className="btn btn-gold investor-primary"
          >
            {t.browse}
          </WorkspaceLink>
        </div>
      </header>

      <div className="container investor-content">
        <div className="investor-account-bar">
          <div className="investor-account-identity">
            <UserRound size={20} aria-hidden="true" />
            <div>
              <span>{t.signedIn}</span>
              <bdi dir="ltr">{user.email}</bdi>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={signOut}
            disabled={leaving}
          >
            {t.signOut}
          </button>
          {signOutError && <p role="alert">{t.signOutError}</p>}
        </div>
        <section aria-labelledby="investor-overview">
          <header className="investor-section-head">
            <div>
              <h2 id="investor-overview">{t.overview}</h2>
            </div>
          </header>
          <div className="investor-stats">
            {stats.map(({ Icon, title, value, path, action }) => (
              <article className="investor-stat" key={title}>
                <span className="investor-stat-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="investor-stat-copy">
                  <h3>{title}</h3>
                  <strong>
                    <bdi dir="ltr">{value}</bdi>
                  </strong>
                </div>
                <WorkspaceLink to={path} className="investor-text-link">
                  {action}
                </WorkspaceLink>
              </article>
            ))}
          </div>
        </section>

        <section
          className="investor-profile"
          id="investor-profile"
          aria-labelledby="investor-profile-title"
        >
          <header className="investor-section-head">
            <h2 id="investor-profile-title">
              {ar ? 'الملف الشخصي' : 'Your profile'}
            </h2>
          </header>
          <form className="investor-profile-form" onSubmit={saveProfile}>
            {[
              ['full_name', ar ? 'الاسم الكامل' : 'Full name', 120],
              ['company', ar ? 'الشركة' : 'Company', 160],
              ['phone', ar ? 'رقم الهاتف' : 'Phone number', 40],
              ['location', ar ? 'الموقع' : 'Location', 160],
            ].map(([key, label, maxLength]) => (
              <label key={key}>
                {label}
                <input
                  value={profile[key]}
                  maxLength={maxLength}
                  onChange={(event) =>
                    setProfile((current) => ({
                      ...current,
                      [key]: event.target.value,
                    }))
                  }
                />
              </label>
            ))}
            <button
              className="btn btn-green"
              disabled={savingProfile || !accountCounts}
              type="submit"
            >
              {savingProfile
                ? ar
                  ? 'جارٍ الحفظ…'
                  : 'Saving…'
                : ar
                  ? 'حفظ البيانات'
                  : 'Save profile'}
            </button>
            {profileStatus && (
              <p role={profileStatus === 'saved' ? 'status' : 'alert'}>
                {profileStatus === 'saved'
                  ? ar
                    ? 'تم حفظ بياناتك.'
                    : 'Your profile was saved.'
                  : ar
                    ? 'تعذّر تحميل البيانات أو حفظها. حاول مجدداً.'
                    : 'Could not load or save your profile. Please try again.'}
              </p>
            )}
          </form>
        </section>

        <section aria-labelledby="investor-recent">
          <header className="investor-section-head">
            <h2 id="investor-recent">{t.projects}</h2>
            <WorkspaceLink to="/opportunities" className="investor-text-link">
              {t.allProjects}
            </WorkspaceLink>
          </header>
          <div className="investor-opportunities">
            {recentProjects.map((project) => (
              <OpportunityCard
                key={project.id}
                project={project}
                ar={ar}
                t={t}
              />
            ))}
          </div>
          <ContentState state={projectState} lang={lang} />
        </section>

        <aside className="investor-note" aria-labelledby="investor-help">
          <span className="investor-note-icon">
            <Mail size={21} aria-hidden="true" />
          </span>
          <div>
            <h2 id="investor-help">{t.help}</h2>
            <p>{t.helpCopy}</p>
          </div>
          <WorkspaceLink to="/contact" className="btn investor-contact">
            {t.contact}
          </WorkspaceLink>
        </aside>
      </div>
    </div>
  )
}
