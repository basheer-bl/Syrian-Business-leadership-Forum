import { useState } from 'react'
import { tr } from '../shared/siteCopy.js'
import {
  PageHero,
  SectionHead,
  FilterDropdown,
  Callout,
} from '../shared/siteUi.jsx'
import {
  BadgeCheck,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Mail,
  Globe2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact as forumContact } from '../shared/contactDetails.js'
import { useSubmission, SubmissionError } from '../shared/useSubmission.jsx'

export function Network({ lang }) {
  const submission = useSubmission('membership', lang)
  const [done, setDone] = useState(false),
    [sector, setSector] = useState('all'),
    [errors, setErrors] = useState({})
  const isArabic = lang === 'ar'
  const clearError = (field) =>
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  const errorMessage = (code) =>
    code === 'invalidEmail'
      ? isArabic
        ? 'أدخل بريداً إلكترونياً صحيحاً.'
        : 'Enter a valid email address.'
      : code === 'shortName'
        ? isArabic
          ? 'أدخل اسماً لا يقل عن حرفين.'
          : 'Enter a name with at least 2 characters.'
        : isArabic
          ? 'هذا الحقل مطلوب.'
          : 'This field is required.'
  const submitMembership = async (event) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget),
      nextErrors = {},
      name = String(values.get('name') || '').trim(),
      email = String(values.get('email') || '').trim(),
      location = String(values.get('location') || '').trim(),
      company = String(values.get('company') || '').trim()
    if (!name) nextErrors.name = 'required'
    else if (name.length < 2) nextErrors.name = 'shortName'
    if (!email) nextErrors.email = 'required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = 'invalidEmail'
    if (!location) nextErrors.location = 'required'
    if (!company) nextErrors.company = 'required'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.getElementById(`network-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }
    if (await submission.submit(event.currentTarget, { details: { sector } }))
      setDone(true)
  }
  const benefits = [
    tr(lang, 'benefit1'),
    tr(lang, 'benefit2'),
    tr(lang, 'benefit3'),
  ]
  const sectors = isArabic
    ? [
        ['جميع القطاعات', 'all'],
        ['التعدين والمعادن', 'mining'],
        ['النفط والطاقة', 'energy'],
        ['الصناعة والتصنيع', 'manufacturing'],
        ['العقارات والبنية التحتية', 'infrastructure'],
        ['التجارة وسلاسل الإمداد', 'trade'],
        ['أخرى', 'other'],
      ]
    : [
        ['All sectors', 'all'],
        ['Mining & minerals', 'mining'],
        ['Oil & energy', 'energy'],
        ['Manufacturing', 'manufacturing'],
        ['Real estate & infrastructure', 'infrastructure'],
        ['Trade & supply chains', 'trade'],
        ['Other', 'other'],
      ]
  return (
    <div className={isArabic ? 'network-page rtl' : 'network-page'}>
      <PageHero
        eyebrow={isArabic ? 'شبكة الأعمال' : 'BUSINESS NETWORK'}
        title={tr(lang, 'networkTitle')}
        sub={tr(lang, 'membershipSub')}
        image="/media/v1/network-1600.webp"
      />
      <section className="section-pad network-benefits-section">
        <div className="container">
          <SectionHead
            eyebrow={isArabic ? 'مزايا العضوية' : 'WHY JOIN THE NETWORK'}
            title={
              isArabic
                ? 'مجتمع يدفع الأعمال إلى الأمام'
                : 'A community that moves business forward'
            }
            sub={
              isArabic
                ? 'نربط قادة الأعمال والخبرات والفرص في سوريا والمهجر ضمن شبكة واحدة.'
                : 'Connect with business leaders, expertise and opportunities across Syria and the diaspora.'
            }
          />
          <div className="network-benefit-grid">
            {benefits.map((item, index) => (
              <article className="network-benefit-card" key={item}>
                <div className="network-benefit-mark">
                  <span>0{index + 1}</span>
                  <BadgeCheck size={19} />
                </div>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="volunteer-band network-community-band">
        <div className="container volunteer-row">
          <div>
            <span className="eyebrow gold">
              {isArabic ? 'مجتمع المنتدى' : 'BLF COMMUNITY'}
            </span>
            <h2>{tr(lang, 'volunteer')}</h2>
            <p>{tr(lang, 'volunteerSub')}</p>
          </div>
          <Link className="btn btn-glass" to="/volunteer">
            {tr(lang, 'volunteerButton')}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section-pad network-application-section">
        <div className="container">
          <SectionHead
            eyebrow={isArabic ? 'الانضمام إلى الشبكة' : 'BECOME A MEMBER'}
            title={tr(lang, 'joinNow')}
            sub={
              isArabic
                ? 'أخبرنا عن عملك لنساعدك في تحديد الخطوة المناسبة للانضمام.'
                : 'Tell us about your business so we can guide your next step.'
            }
          />
          <div className="network-application-card">
            {done ? (
              <div className="form-success compact" role="status">
                <Check size={20} />
                <b>
                  {isArabic
                    ? 'تم استلام طلب العضوية بنجاح.'
                    : 'Your membership request has been received.'}
                </b>
              </div>
            ) : (
              <form
                className="membership-form network-application-form"
                noValidate
                onSubmit={submitMembership}
              >
                <SubmissionError message={submission.error} />
                {Object.keys(errors).length > 0 && (
                  <div className="network-form-alert" role="alert">
                    <span aria-hidden="true">!</span>
                    <div>
                      <b>
                        {isArabic
                          ? 'يرجى مراجعة البيانات'
                          : 'Please review your details'}
                      </b>
                      <small>
                        {isArabic
                          ? 'صحّح الحقول المحددة ثم أعد إرسال الطلب.'
                          : 'Correct the highlighted fields, then submit the form again.'}
                      </small>
                    </div>
                  </div>
                )}
                <label
                  className={errors.name ? 'has-error' : ''}
                  htmlFor="network-name"
                >
                  {tr(lang, 'name')}
                  <input
                    id="network-name"
                    name="name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'network-name-error' : undefined
                    }
                    onChange={() => clearError('name')}
                  />
                  {errors.name && (
                    <span className="field-error" id="network-name-error">
                      {errorMessage(errors.name)}
                    </span>
                  )}
                </label>
                <label
                  className={errors.email ? 'has-error' : ''}
                  htmlFor="network-email"
                >
                  {tr(lang, 'email')}
                  <input
                    id="network-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'network-email-error' : undefined
                    }
                    onChange={() => clearError('email')}
                  />
                  {errors.email && (
                    <span className="field-error" id="network-email-error">
                      {errorMessage(errors.email)}
                    </span>
                  )}
                </label>
                <label
                  className={errors.location ? 'has-error' : ''}
                  htmlFor="network-location"
                >
                  {isArabic ? 'البلد والمدينة' : 'Country and city'}
                  <input
                    id="network-location"
                    name="location"
                    autoComplete="address-level2"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? 'network-location-error' : undefined
                    }
                    onChange={() => clearError('location')}
                  />
                  {errors.location && (
                    <span className="field-error" id="network-location-error">
                      {errorMessage(errors.location)}
                    </span>
                  )}
                </label>
                <label
                  className={errors.company ? 'has-error' : ''}
                  htmlFor="network-company"
                >
                  {tr(lang, 'company')}
                  <input
                    id="network-company"
                    name="company"
                    autoComplete="organization"
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={
                      errors.company ? 'network-company-error' : undefined
                    }
                    onChange={() => clearError('company')}
                  />
                  {errors.company && (
                    <span className="field-error" id="network-company-error">
                      {errorMessage(errors.company)}
                    </span>
                  )}
                </label>
                <div className="custom-form-field">
                  <label htmlFor="network-sector">
                    {isArabic ? 'مجال الاهتمام' : 'Sector of interest'}
                  </label>
                  <FilterDropdown
                    lang={lang}
                    label={isArabic ? 'مجال الاهتمام' : 'Sector of interest'}
                    value={sector}
                    options={sectors.map(([label, value]) => ({
                      value,
                      label,
                    }))}
                    onChange={setSector}
                    className="form-select"
                    id="network-sector"
                    name="sector"
                    showLabel={false}
                  />
                </div>
                <button
                  className="btn btn-green full"
                  type="submit"
                  disabled={submission.pending}
                >
                  {isArabic ? 'إرسال طلب العضوية' : 'Send membership request'}
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Callout lang={lang} />
    </div>
  )
}

export function Volunteer({ lang }) {
  const submission = useSubmission('volunteer', lang)
  const [done, setDone] = useState(false)
  const isArabic = lang === 'ar'
  return (
    <>
      <PageHero
        eyebrow={isArabic ? 'انضم إلى فريقنا' : 'JOIN THE TEAM'}
        title={tr(lang, 'volunteer')}
        sub={tr(lang, 'volunteerSub')}
      />
      <section
        className={
          isArabic
            ? 'section-pad volunteer-page-section rtl'
            : 'section-pad volunteer-page-section'
        }
      >
        <div className="container">
          <header className="volunteer-page-heading">
            <span className="eyebrow">
              {isArabic ? 'ساهم في مجتمع الأعمال' : 'MAKE A CONTRIBUTION'}
            </span>
            <h2>{isArabic ? 'ساهم بخبرتك' : 'Bring your skills'}</h2>
            <span className="volunteer-heading-rule" aria-hidden="true" />
            <p>
              {isArabic
                ? 'يساعد المتطوعون في استقبال المشاركين والترجمة والإعلام وتنظيم القاعات والدعم التقني في فعاليات المنتدى.'
                : 'Volunteers support BLF events with reception, translation, media, room coordination and technical assistance.'}
            </p>
            <p>
              {isArabic
                ? 'أخبرنا عن مهاراتك ومواعيد تفرغك والفعاليات التي تناسبك.'
                : 'Tell us about your skills, availability and the events that interest you.'}
            </p>
          </header>
          <div className="application-card volunteer-page-form">
            <span className="eyebrow">
              {isArabic ? 'فرص التطوع' : 'VOLUNTEER INTEREST'}
            </span>
            <h3>{isArabic ? 'استمارة التطوع' : 'Share your interest'}</h3>
            {done ? (
              <div className="form-success" role="status">
                <div>
                  <Check size={23} />
                </div>
                <h3>{tr(lang, 'sendSuccess')}</h3>
                <p>{tr(lang, 'formNote')}</p>
              </div>
            ) : (
              <form
                className="membership-form"
                onSubmit={async (e) => {
                  e.preventDefault()
                  const form = e.currentTarget
                  const data = new FormData(form)
                  if (
                    await submission.submit(form, {
                      details: {
                        skills: data.get('skills'),
                        availability: data.get('availability'),
                        consent: true,
                      },
                    })
                  )
                    setDone(true)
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
                    dir="ltr"
                    autoComplete="email"
                    required
                  />
                </label>
                <label>
                  {isArabic ? 'المحافظة' : 'Governorate'}
                  <input
                    name="governorate"
                    autoComplete="address-level1"
                    required
                  />
                </label>
                <label>
                  {isArabic ? 'اللغات والمهارات' : 'Languages and skills'}
                  <textarea name="skills" rows="3" required />
                </label>
                <label>
                  {isArabic ? 'التفرغ والخبرات' : 'Availability and experience'}
                  <textarea name="availability" rows="3" required />
                </label>
                <label className="check-label">
                  <input type="checkbox" required />
                  {isArabic
                    ? 'أوافق على التواصل معي بخصوص فرص التطوع.'
                    : 'I agree to be contacted about volunteer opportunities.'}
                </label>
                <button
                  className="btn btn-green full"
                  type="submit"
                  disabled={submission.pending}
                >
                  <span>{tr(lang, 'send')}</span>
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export function Contact({ lang }) {
  const submission = useSubmission('contact', lang)
  const [done, setDone] = useState(false),
    [topic, setTopic] = useState('investment')
  const isArabic = lang === 'ar'
  const topicLabel = isArabic ? 'الموضوع' : 'Topic'
  const topics = [
    { value: 'investment', label: tr(lang, 'investment') },
    { value: 'programs', label: tr(lang, 'programs') },
    { value: 'membership', label: tr(lang, 'membership') },
    { value: 'events', label: tr(lang, 'eventsLabel') },
    { value: 'other', label: isArabic ? 'أخرى' : 'Other' },
  ]
  return (
    <>
      <PageHero
        eyebrow={isArabic ? 'تواصل مع المنتدى' : 'CONTACT BLF'}
        title={isArabic ? 'تواصل معنا' : 'Start a conversation'}
        sub={
          isArabic
            ? 'اختر الموضوع الأقرب لاستفسارك وسيصلك فريق المنتدى.'
            : 'Choose a topic and the right member of the BLF team will get back to you.'
        }
      />
      <section
        className={`section-pad contact-page-section${isArabic ? ' rtl' : ''}`}
      >
        <div className="container">
          <header className="contact-page-heading">
            <span className="eyebrow">
              {isArabic ? 'نحن هنا للمساعدة' : 'WE’RE HERE TO HELP'}
            </span>
            <h2>
              {isArabic ? 'اختر طريق التواصل' : 'Find the right conversation'}
            </h2>
            <span className="contact-heading-rule" aria-hidden="true" />
            <p>
              {isArabic
                ? 'للاستفسار عن الفرص أو البرامج أو العضوية أو الفعاليات، أرسل رسالتك إلى فريق المنتدى.'
                : 'For questions about opportunities, programs, membership or events, send a message to the BLF team.'}
            </p>
          </header>
          <div className="application-card contact-page-form">
            <span className="eyebrow">
              {isArabic ? 'نموذج التواصل' : 'CONTACT FORM'}
            </span>
            {done ? (
              <div className="form-success" role="status">
                <div>
                  <Check size={23} />
                </div>
                <h3>
                  {isArabic
                    ? 'وصلتنا رسالتك'
                    : 'Your message has been received'}
                </h3>
                <p>
                  {isArabic
                    ? 'سيراجع فريق المنتدى رسالتك ويتواصل معك.'
                    : 'The BLF team will review your message and follow up.'}
                </p>
              </div>
            ) : (
              <form
                className="membership-form"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (
                    await submission.submit(e.currentTarget, { subject: topic })
                  )
                    setDone(true)
                }}
              >
                <SubmissionError message={submission.error} />
                <div className="contact-form-grid">
                  <label htmlFor="contact-name">
                    {tr(lang, 'name')}
                    <input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label htmlFor="contact-email">
                    {tr(lang, 'email')}
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>
                <div className="custom-form-field contact-topic-field">
                  <label htmlFor="contact-topic">{topicLabel}</label>
                  <FilterDropdown
                    lang={lang}
                    label={topicLabel}
                    value={topic}
                    options={topics}
                    onChange={setTopic}
                    className="form-select"
                    id="contact-topic"
                    name="topic"
                    showLabel={false}
                  />
                </div>
                <label htmlFor="contact-message">
                  {tr(lang, 'message')}
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder={
                      isArabic
                        ? 'اكتب رسالتك أو سؤالك هنا'
                        : 'Write your message or question here'
                    }
                  />
                </label>
                <p className="form-note">
                  <ShieldCheck size={15} />
                  <span>
                    {isArabic
                      ? 'سيراجع فريق المنتدى رسالتك ويتواصل معك.'
                      : 'The BLF team will review your message and follow up.'}
                  </span>
                </p>
                <button className="btn btn-green contact-submit" type="submit">
                  <span>{tr(lang, 'send')}</span>
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
          <div
            className="contact-channels"
            aria-label={isArabic ? 'معلومات التواصل' : 'Contact information'}
          >
            <a
              className="contact-channel"
              href={'mailto:' + forumContact.email}
            >
              <span className="contact-channel-icon">
                <Mail size={19} />
              </span>
              <span>
                <small>
                  {isArabic ? 'الاستفسارات العامة' : 'GENERAL ENQUIRIES'}
                </small>
                <b>{forumContact.email}</b>
              </span>
              <ArrowUpRight size={15} />
            </a>
            <div className="contact-channel">
              <span className="contact-channel-icon">
                <Globe2 size={19} />
              </span>
              <span>
                <small>{isArabic ? 'الموقع' : 'LOCATION'}</small>
                <b>{isArabic ? 'دمشق، سوريا' : 'Damascus, Syria'}</b>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
