import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Globe2, ArrowUpRight, X, Menu } from 'lucide-react'
import { tr } from '../shared/siteCopy.js'

const paths = [
  '/',
  '/about',
  '/programs',
  '/opportunities',
  '/network',
  '/news',
]

export default function Header({ lang, setLang, menu, setMenu }) {
  const location = useLocation(),
    navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const nav = tr(lang, 'nav')
  const overlayRoutes = [
    '/',
    '/about',
    '/programs',
    '/opportunities',
    '/network',
    '/news',
    '/events',
    '/volunteer',
    '/contact',
  ]
  const overContent = overlayRoutes.includes(location.pathname)
  const transparent = overContent && !scrolled && !menu
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <header
      className={`site-header${overContent ? ' header-over-content' : ''}${transparent ? ' header-overlay' : ''}`}
    >
      <div className="header-inner">
        <Link to="/" className="brand brand-circle-wrap">
          <img
            className="brand-circle"
            src="/media/v1/seal-compact.webp"
            alt="منتدى ريادة الأعمال · Business Leadership Forum"
          />
        </Link>
        <nav
          id="main-navigation"
          className={menu ? 'main-nav show' : 'main-nav'}
        >
          {nav.map((n, i) => (
            <NavLink
              key={n}
              to={paths[i]}
              onClick={() => setMenu(false)}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {n}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn language"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            aria-label={
              lang === 'en'
                ? 'Change language to Arabic'
                : 'تغيير اللغة إلى الإنجليزية'
            }
          >
            <Globe2 size={17} />
            <span
              lang={lang === 'en' ? 'ar' : 'en'}
              dir={lang === 'en' ? 'rtl' : 'ltr'}
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </span>
          </button>
          <button
            className="workspace-btn"
            type="button"
            onClick={() => {
              setMenu(false)
              navigate('/investor?lang=' + lang)
            }}
            aria-label={tr(lang, 'account')}
          >
            <span className="workspace-label" lang={lang}>
              {tr(lang, 'account')}
            </span>
            {lang === 'en' && (
              <span className="workspace-label-short">Investor</span>
            )}
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <button
            className="icon-btn mobile-menu"
            type="button"
            onClick={() => setMenu(!menu)}
            aria-controls="main-navigation"
            aria-expanded={menu}
            aria-label={
              lang === 'ar'
                ? menu
                  ? 'إغلاق القائمة'
                  : 'فتح القائمة'
                : menu
                  ? 'Close menu'
                  : 'Open menu'
            }
          >
            {menu ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
