import legalContent from './legalContent.js'
import { PageHero } from '../shared/siteUi.jsx'
import { contact as forumContact } from '../shared/contactDetails.js'

export default function Legal({ lang, kind }) {
  const ar = lang === 'ar'
  const privacy = kind === 'privacy'
  const copy = legalContent[ar ? 'ar' : 'en'][privacy ? 'privacy' : 'terms']
  return (
    <main className={`legal-page${ar ? ' rtl' : ''}`}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} sub={copy.subtitle} />
      <section className="section-pad legal-page-body">
        <div className="container legal-layout">
          <nav className="legal-contents" aria-label={copy.contents}>
            <span className="eyebrow">{copy.contents}</span>
            <ol>
              {copy.sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <b>{section.title}</b>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article
            className={`legal-content ${privacy ? 'privacy-content' : 'terms-content'}`}
          >
            <div className="legal-meta">
              <span>{copy.updated}</span>
              <span>
                {privacy
                  ? ar
                    ? 'إشعار الخصوصية'
                    : 'PRIVACY NOTICE'
                  : ar
                    ? 'شروط الاستخدام'
                    : 'TERMS OF USE'}
              </span>
            </div>
            <aside className="legal-summary" role="note">
              <span className="eyebrow">
                {ar ? 'ملاحظة مهمة' : 'PLEASE NOTE'}
              </span>
              <h2>{copy.summaryTitle}</h2>
              <p>{copy.summary}</p>
            </aside>
            {copy.sections.map((section, index) => (
              <section
                className="legal-section"
                id={section.id}
                key={section.id}
              >
                <div className="legal-section-heading">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h2>{section.title}</h2>
                </div>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <aside className="legal-contact">
              <div>
                <span className="eyebrow">{ar ? 'للتواصل' : 'CONTACT'}</span>
                <h2>{copy.contactTitle}</h2>
                <p>{copy.contactText}</p>
              </div>
              <a href={'mailto:' + forumContact.email}>{forumContact.email}</a>
            </aside>
          </article>
        </div>
      </section>
    </main>
  )
}
