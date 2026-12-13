import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../investor/investorAuth.js'
import './DatabaseDashboard.css'

const sections = {
  opportunities: {
    en: 'Opportunities',
    ar: 'الفرص الاستثمارية',
    fields: [
      'reference',
      'title_ar',
      'title_en',
      'summary_ar',
      'summary_en',
      'description_ar',
      'description_en',
      'sector_ar',
      'sector_en',
      'location_ar',
      'location_en',
      'investment_model_ar',
      'investment_model_en',
      'capital_display',
      'image_url',
      'availability',
      'status',
      'home_slot',
    ],
    required: ['reference', 'title_ar', 'title_en'],
    limit: 3,
  },
  programs: {
    en: 'Programs',
    ar: 'البرامج',
    fields: [
      'slug',
      'title_ar',
      'title_en',
      'summary_ar',
      'summary_en',
      'body_ar',
      'body_en',
      'image_url',
      'status',
      'home_slot',
    ],
    required: ['slug', 'title_ar', 'title_en'],
    limit: 3,
  },
  events: {
    en: 'Events',
    ar: 'الفعاليات',
    fields: [
      'slug',
      'title_ar',
      'title_en',
      'description_ar',
      'description_en',
      'location_ar',
      'location_en',
      'format_ar',
      'format_en',
      'starts_at',
      'ends_at',
      'image_url',
      'status',
      'home_slot',
    ],
    required: ['slug', 'title_ar', 'title_en'],
    limit: 2,
  },
  articles: {
    en: 'News',
    ar: 'الأخبار',
    fields: [
      'slug',
      'title_ar',
      'title_en',
      'summary_ar',
      'summary_en',
      'body_ar',
      'body_en',
      'category_ar',
      'category_en',
      'image_url',
      'published_at',
      'status',
      'home_slot',
    ],
    required: ['slug', 'title_ar', 'title_en'],
    limit: 3,
  },
  board_members: {
    en: 'Leadership',
    ar: 'مجلس الإدارة والفريق التنفيذي',
    fields: [
      'name_ar',
      'name_en',
      'role_ar',
      'role_en',
      'photo_url',
      'sort_order',
      'published',
    ],
    required: ['name_ar', 'name_en', 'role_ar', 'role_en'],
  },
  form_submissions: { en: 'Requests', ar: 'الطلبات' },
}
const labels = {
  reference: ['Reference', 'الرقم المرجعي'],
  slug: ['Page identifier', 'معرّف الصفحة'],
  title_ar: ['Arabic title', 'العنوان بالعربية'],
  title_en: ['English title', 'العنوان بالإنجليزية'],
  name_ar: ['Arabic name', 'الاسم بالعربية'],
  name_en: ['English name', 'الاسم بالإنجليزية'],
  role_ar: ['Arabic role', 'الصفة بالعربية'],
  role_en: ['English role', 'الصفة بالإنجليزية'],
  summary_ar: ['Arabic summary', 'الملخص بالعربية'],
  summary_en: ['English summary', 'الملخص بالإنجليزية'],
  description_ar: ['Arabic description', 'الوصف بالعربية'],
  description_en: ['English description', 'الوصف بالإنجليزية'],
  body_ar: ['Arabic content', 'المحتوى بالعربية'],
  body_en: ['English content', 'المحتوى بالإنجليزية'],
  sector_ar: ['Arabic sector', 'القطاع بالعربية'],
  sector_en: ['English sector', 'القطاع بالإنجليزية'],
  location_ar: ['Arabic location', 'الموقع بالعربية'],
  location_en: ['English location', 'الموقع بالإنجليزية'],
  format_ar: ['Arabic attendance format', 'طريقة الحضور بالعربية'],
  format_en: ['English attendance format', 'طريقة الحضور بالإنجليزية'],
  investment_model_ar: ['Arabic investment model', 'نموذج الاستثمار بالعربية'],
  investment_model_en: [
    'English investment model',
    'نموذج الاستثمار بالإنجليزية',
  ],
  category_ar: ['Arabic category', 'التصنيف بالعربية'],
  category_en: ['English category', 'التصنيف بالإنجليزية'],
  capital_display: ['Estimated capital', 'رأس المال التقديري'],
  image_url: ['Cover image URL', 'رابط صورة الغلاف'],
  photo_url: ['Portrait URL', 'رابط الصورة الشخصية'],
  availability: ['Availability', 'حالة الفرصة'],
  status: ['Status', 'الحالة'],
  home_slot: ['Homepage position', 'الظهور في الرئيسية'],
  published: ['Show on the About page', 'الظهور في صفحة المنتدى'],
  sort_order: ['Display order', 'ترتيب العرض'],
  starts_at: ['Starts at', 'موعد البدء'],
  ends_at: ['Ends at', 'موعد الانتهاء'],
  published_at: ['Published at', 'تاريخ النشر'],
}
const statusOptions = ['draft', 'published', 'archived']
const availabilityOptions = ['open', 'coming_soon', 'closed']
const dates = ['starts_at', 'ends_at', 'published_at']
const longText = ['summary', 'description', 'body']

function Field({ field, section, value, onChange, ar }) {
  const label = labels[field][ar ? 1 : 0]
  const common = {
    id: field,
    value: value ?? '',
    onChange: (e) => onChange(field, e.target.value),
    required: section.required?.includes(field),
    dir: field.endsWith('_ar') ? 'rtl' : undefined,
  }
  if (field === 'published')
    return (
      <label className="db-check">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(field, e.target.checked)}
        />
        {label}
      </label>
    )
  if (field === 'status' || field === 'availability')
    return (
      <label htmlFor={field}>
        {label}
        <select {...common}>
          {(field === 'status' ? statusOptions : availabilityOptions).map(
            (option) => (
              <option key={option} value={option}>
                {option.replace('_', ' ')}
              </option>
            ),
          )}
        </select>
      </label>
    )
  if (field === 'home_slot')
    return (
      <label htmlFor={field}>
        {label}
        <select {...common}>
          <option value="">{ar ? 'عدم العرض' : 'Not shown'}</option>
          {Array.from({ length: section.limit }, (_, index) => (
            <option key={index} value={index + 1}>
              {index + 1}
            </option>
          ))}
        </select>
      </label>
    )
  if (longText.some((prefix) => field.startsWith(prefix)))
    return (
      <label htmlFor={field}>
        {label}
        <textarea {...common} rows={4} />
      </label>
    )
  return (
    <label htmlFor={field}>
      {label}
      <input
        {...common}
        type={
          dates.includes(field)
            ? 'datetime-local'
            : field === 'sort_order'
              ? 'number'
              : 'text'
        }
      />
    </label>
  )
}

export default function DatabaseDashboard({ lang }) {
  const ar = lang === 'ar'
  const [access, setAccess] = useState('loading')
  const [active, setActive] = useState('opportunities')
  const [records, setRecords] = useState([])
  const [draft, setDraft] = useState(null)
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const section = sections[active]

  useEffect(() => {
    let live = true
    async function checkAccess() {
      if (!supabase) {
        if (live) setAccess('error')
        return
      }
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser()
      if (!live) return
      if (error || !user?.email_confirmed_at) {
        setAccess('signin')
        return
      }
      const result = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', user.id)
        .maybeSingle()
      if (live)
        setAccess(result.error ? 'error' : result.data ? 'allowed' : 'denied')
    }
    checkAccess().catch(() => {
      if (live) setAccess('error')
    })
    const subscription = supabase?.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') setAccess('signin')
    })
    return () => {
      live = false
      subscription?.data.subscription.unsubscribe()
    }
  }, [])

  const load = useCallback(async () => {
    setBusy(true)
    setNotice('')
    const result = await supabase
      .from(active)
      .select('*')
      .order('created_at', { ascending: false })
    if (result.error)
      setNotice(ar ? 'تعذّر تحميل البيانات.' : 'Could not load records.')
    else setRecords(result.data)
    setBusy(false)
  }, [active, ar])
  useEffect(() => {
    if (access === 'allowed') {
      setDraft(null)
      load()
    }
  }, [access, load])

  async function save(event) {
    event.preventDefault()
    setBusy(true)
    setNotice('')
    const values = {}
    for (const field of section.fields) {
      const value = draft[field]
      if (field === 'home_slot')
        values[field] = value === '' || value == null ? null : Number(value)
      else if (field === 'sort_order') values[field] = Number(value || 0)
      else if (dates.includes(field))
        values[field] = value ? new Date(value).toISOString() : null
      else if (field === 'published') values[field] = Boolean(value)
      else
        values[field] = typeof value === 'string' ? value.trim() : (value ?? '')
    }
    if (draft.id) values.id = draft.id
    const result = await supabase
      .from(active)
      .upsert(values)
      .select('id')
      .single()
    if (result.error) {
      setNotice(
        result.error.code === '23505'
          ? ar
            ? 'المعرّف أو موضع الرئيسية مستخدم بالفعل.'
            : 'That identifier or homepage position is already in use.'
          : ar
            ? 'تعذّر حفظ البيانات. تحقّق من الحقول وحاول مجدداً.'
            : 'Could not save. Check the fields and try again.',
      )
      setBusy(false)
      return
    }
    setDraft(null)
    await load()
    setNotice(ar ? 'تم الحفظ.' : 'Saved.')
  }
  async function updateRequest(id, status) {
    setBusy(true)
    const result = await supabase
      .from('form_submissions')
      .update({ status })
      .eq('id', id)
      .select('id')
      .single()
    if (result.error) {
      setNotice(ar ? 'تعذّر تحديث الطلب.' : 'Could not update the request.')
      setBusy(false)
      return
    }
    await load()
  }
  if (access !== 'allowed')
    return (
      <section className="db-gate">
        <h1>{ar ? 'لوحة الإدارة' : 'Administration'}</h1>
        <p>
          {access === 'loading'
            ? ar
              ? 'جارٍ التحقق…'
              : 'Checking access…'
            : access === 'signin'
              ? ar
                ? 'سجّل الدخول إلى حساب الإدارة.'
                : 'Sign in to your administrator account.'
              : access === 'denied'
                ? ar
                  ? 'هذا الحساب لا يملك صلاحية الإدارة.'
                  : 'This account does not have administrator access.'
                : ar
                  ? 'تعذّر التحقق من الصلاحيات.'
                  : 'Could not verify access.'}
        </p>
        {access === 'signin' && (
          <Link className="btn btn-green" to={'/investor?lang=' + lang}>
            {ar ? 'تسجيل الدخول' : 'Sign in'}
          </Link>
        )}
      </section>
    )
  return (
    <div className="db-dashboard">
      <header>
        <span>BUSINESS LEADERSHIP FORUM</span>
        <h1>{ar ? 'لوحة الإدارة' : 'Administration'}</h1>
        <Link to="/">{ar ? 'الموقع' : 'Website'}</Link>
        <button
          className="btn btn-outline"
          type="button"
          onClick={() => supabase.auth.signOut({ scope: 'local' })}
        >
          {ar ? 'تسجيل الخروج' : 'Sign out'}
        </button>
      </header>
      <nav aria-label={ar ? 'أقسام الإدارة' : 'Dashboard sections'}>
        {Object.entries(sections).map(([key, value]) => (
          <button
            type="button"
            className={key === active ? 'active' : ''}
            key={key}
            onClick={() => setActive(key)}
          >
            {ar ? value.ar : value.en}
          </button>
        ))}
      </nav>
      <main>
        <div className="db-heading">
          <h2>{ar ? section.ar : section.en}</h2>
          {section.fields && !draft && (
            <button
              className="btn btn-green"
              type="button"
              onClick={() =>
                setDraft({ status: 'draft', availability: 'open' })
              }
            >
              {ar ? 'إضافة' : 'Add'}
            </button>
          )}
        </div>
        {notice && (
          <p className="db-notice" role="status">
            {notice}
          </p>
        )}
        {draft ? (
          <form className="db-editor" onSubmit={save}>
            <h3>{draft.id ? (ar ? 'تعديل' : 'Edit') : ar ? 'إضافة' : 'Add'}</h3>
            <div className="db-fields">
              {section.fields.map((field) => (
                <Field
                  key={field}
                  field={field}
                  section={section}
                  ar={ar}
                  value={
                    dates.includes(field) && draft[field]
                      ? new Date(draft[field]).toISOString().slice(0, 16)
                      : draft[field]
                  }
                  onChange={(name, value) =>
                    setDraft((current) => ({ ...current, [name]: value }))
                  }
                />
              ))}
            </div>
            <div className="db-actions">
              <button className="btn btn-green" disabled={busy} type="submit">
                {ar ? 'حفظ' : 'Save'}
              </button>
              <button
                className="btn btn-outline"
                type="button"
                onClick={() => setDraft(null)}
              >
                {ar ? 'إلغاء' : 'Cancel'}
              </button>
            </div>
          </form>
        ) : (
          <div className="db-list">
            {records.map((record) => (
              <article key={record.id}>
                <div>
                  <strong dir="auto">
                    {ar
                      ? record.title_ar || record.name_ar || record.full_name
                      : record.title_en || record.name_en || record.full_name}
                  </strong>
                  <p dir="auto">
                    {record.reference ||
                      record.email ||
                      record.role_en ||
                      record.slug}
                  </p>
                  {active === 'form_submissions' && (
                    <>
                      <p dir="auto">
                        {record.kind} · {record.subject}
                      </p>
                      <p dir="auto">{record.message}</p>
                      <p dir="auto">
                        {record.company} {record.location}
                      </p>
                      {Object.entries(record.details || {}).map(
                        ([key, value]) => (
                          <p key={key} dir="auto">
                            {key}: {String(value)}
                          </p>
                        ),
                      )}
                    </>
                  )}
                </div>
                <div>
                  {active === 'form_submissions' ? (
                    <select
                      aria-label={ar ? 'حالة الطلب' : 'Request status'}
                      value={record.status}
                      disabled={busy}
                      onChange={(e) => updateRequest(record.id, e.target.value)}
                    >
                      {['new', 'in_review', 'contacted', 'closed'].map(
                        (value) => (
                          <option key={value} value={value}>
                            {value.replace('_', ' ')}
                          </option>
                        ),
                      )}
                    </select>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setDraft(record)}
                    >
                      {ar ? 'تعديل' : 'Edit'}
                    </button>
                  )}
                </div>
              </article>
            ))}
            {!busy && records.length === 0 && (
              <p>{ar ? 'لا توجد سجلات بعد.' : 'No records yet.'}</p>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
