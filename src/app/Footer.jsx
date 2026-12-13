import { Link } from 'react-router-dom'
import { Globe2 } from 'lucide-react'
import { contact as forumContact } from '../shared/contactDetails.js'
import { tr } from '../shared/siteCopy.js'

export default function Footer({ lang, setChat }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-brand-lockup">
              <Link to="/" className="footer-logo">
                <img
                  src="/media/v1/seal-compact.webp"
                  alt="منتدى ريادة الأعمال · Business Leadership Forum"
                />
              </Link>
              <div className="footer-brand-name">
                <b lang="ar">منتدى ريادة الأعمال</b>
                <span lang="en">BUSINESS LEADERSHIP FORUM</span>
              </div>
            </div>
            <p>{tr(lang, 'homeAboutText')}</p>
            <span>
              <Globe2 size={14} />
              {tr(lang, 'location')}
            </span>
          </div>
          <div className="footer-col">
            <b>{lang === 'ar' ? 'استكشف' : 'Explore'}</b>
            <Link to="/about">{tr(lang, 'nav')[1]}</Link>
            <Link to="/programs">{tr(lang, 'nav')[2]}</Link>
            <Link to="/opportunities">{tr(lang, 'nav')[3]}</Link>
            <Link to="/network">{tr(lang, 'nav')[4]}</Link>
          </div>
          <div className="footer-col">
            <b>{lang === 'ar' ? 'المجتمع' : 'Community'}</b>
            <Link to="/news">{tr(lang, 'nav')[5]}</Link>
            <Link to="/events">{tr(lang, 'allEvents')}</Link>
            <Link to="/volunteer">{tr(lang, 'volunteerButton')}</Link>
            <Link to="/contact">{tr(lang, 'contactTitle')}</Link>
          </div>
          <div className="footer-col">
            <b>{lang === 'ar' ? 'تواصل' : 'Connect'}</b>
            <a href={'mailto:' + forumContact.email}>{forumContact.email}</a>
            <button onClick={() => setChat(true)}>
              {tr(lang, 'assistant')}
            </button>
            <Link to="/contact">
              {lang === 'ar' ? 'استفسارات الأعمال' : 'Business enquiries'}
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span
            className="footer-copyright"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          >
            {lang === 'ar' ? (
              <>
                جميع الحقوق محفوظة لمنتدى ريادة الأعمال{' '}
                <bdi dir="ltr">2026</bdi>
              </>
            ) : (
              tr(lang, 'copyright')
            )}
          </span>
          <div>
            <Link to="/privacy">{lang === 'ar' ? 'الخصوصية' : 'Privacy'}</Link>
            <Link to="/terms">{lang === 'ar' ? 'الشروط' : 'Terms'}</Link>
          </div>
          <span>{lang === 'ar' ? 'بُني ليربط.' : 'Built to connect.'}</span>
        </div>
      </div>
    </footer>
  )
}
