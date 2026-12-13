import React, { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import InvestorWorkspace from './InvestorWorkspace.jsx'
import {
  investorAuth,
  investorCallback,
  investorLink,
  isRecovering,
  setRecoveryUser,
} from './investorAuth.js'
import './InvestorAccess.css'

const MIN_PASSWORD = 12

const labels = {
  en: {
    workspace: 'Investor workspace',
    login: 'Sign in',
    register: 'Create an account',
    forgot: 'Forgot your password?',
    reset: 'Choose a new password',
    resend: 'Resend confirmation',
    newInvestor: 'New to the investor workspace?',
    registerIntro:
      'Create an investor account and confirm your email to get started.',
    forgotIntro: 'Enter the email address you use for your investor account.',
    resetIntro: 'Choose a new password for your account.',
    resendIntro: 'Enter the email address you used to register.',
    name: 'Full name',
    email: 'Email address',
    password: 'Password',
    confirm: 'Confirm password',
    minimum: 'Use at least 12 characters.',
    sendReset: 'Send reset link',
    savePassword: 'Update password',
    back: 'Back to sign in',
    browse: 'Browse investment opportunities',
    checking: 'Checking your account…',
    verifying: 'Checking your email link…',
    unavailable:
      'Investor accounts are not available yet. You can still browse opportunities or contact BLF.',
    contact: 'Contact BLF',
    emailNotice:
      'Check your email for a link to confirm your account. Open it in the browser you used to register.',
    resetNotice:
      'If an account exists for this address, you’ll receive a reset link. Open it in this browser.',
    resendNotice:
      'If the address still needs confirmation, you’ll receive a new link. Open it in this browser.',
    invalidLink:
      'This link is invalid or has expired. Use a new link in the browser where you requested it.',
    invalid_credentials:
      'Check your email address and password, then try again.',
    email_not_confirmed: 'Confirm your email before signing in.',
    weak_password: 'Choose a stronger password with at least 12 characters.',
    same_password: 'Choose a password you haven’t used on this account before.',
    mismatch: 'The passwords don’t match.',
    invalidName: 'Enter your name.',
    limited: 'Too many attempts. Wait a few minutes and try again.',
    generic: 'We couldn’t complete that request. Please try again.',
    sessionError:
      'We couldn’t verify your session. Check your connection and try again.',
    retry: 'Try again',
  },
  ar: {
    workspace: 'مساحة المستثمر',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    forgot: 'نسيت كلمة المرور؟',
    reset: 'اختر كلمة مرور جديدة',
    resend: 'إعادة إرسال رابط التأكيد',
    newInvestor: 'ليس لديك حساب بعد؟',
    registerIntro: 'أنشئ حساب مستثمر وأكّد بريدك الإلكتروني للبدء.',
    forgotIntro: 'أدخل عنوان البريد الإلكتروني المرتبط بحسابك.',
    resetIntro: 'اختر كلمة مرور جديدة لحسابك.',
    resendIntro: 'أدخل عنوان البريد الإلكتروني الذي استخدمته عند التسجيل.',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    confirm: 'تأكيد كلمة المرور',
    minimum: 'استخدم 12 حرفاً على الأقل.',
    sendReset: 'إرسال رابط إعادة التعيين',
    savePassword: 'تحديث كلمة المرور',
    back: 'العودة إلى تسجيل الدخول',
    browse: 'تصفّح الفرص الاستثمارية',
    checking: 'جارٍ التحقق من حسابك…',
    verifying: 'جارٍ التحقق من رابط البريد…',
    unavailable:
      'حسابات المستثمرين غير متاحة حالياً. يمكنك تصفّح الفرص أو التواصل مع المنتدى.',
    contact: 'تواصل معنا',
    emailNotice:
      'تحقّق من بريدك الإلكتروني لتأكيد حسابك. افتح الرابط في المتصفّح الذي استخدمته للتسجيل.',
    resetNotice:
      'إذا كان هذا البريد مسجّلاً، فسيصلك رابط لإعادة تعيين كلمة المرور. افتحه في هذا المتصفّح.',
    resendNotice:
      'إذا كان بريدك بحاجة إلى تأكيد، فسيصلك رابط جديد. افتحه في هذا المتصفّح.',
    invalidLink:
      'هذا الرابط غير صالح أو انتهت صلاحيته. اطلب رابطاً جديداً وافتحه في نفس المتصفّح.',
    invalid_credentials: 'تحقّق من البريد الإلكتروني وكلمة المرور وحاول مجدداً.',
    email_not_confirmed: 'أكّد بريدك الإلكتروني قبل تسجيل الدخول.',
    weak_password: 'اختر كلمة مرور أقوى تتألف من 12 حرفاً على الأقل.',
    same_password: 'اختر كلمة مرور لم تستخدمها من قبل لهذا الحساب.',
    mismatch: 'كلمتا المرور غير متطابقتين.',
    invalidName: 'أدخل اسمك.',
    limited: 'محاولات كثيرة. انتظر بضع دقائق وحاول مجدداً.',
    generic: 'تعذّر إكمال الطلب. حاول مجدداً.',
    sessionError: 'تعذّر التحقق من جلستك. تحقّق من الاتصال وحاول مجدداً.',
    retry: 'حاول مجدداً',
  },
}

function AuthLayout({ t, title, intro, children }) {
  return (
    <section
      className="investor-auth-page"
      aria-labelledby="investor-auth-title"
    >
      <div className="investor-auth-card">
        <div className="investor-auth-head">
          <img
            className="investor-auth-logo"
            src="/media/v1/seal-compact.webp"
            alt=""
            width="68"
            height="68"
          />
          {title !== t.workspace && <p className="eyebrow">{t.workspace}</p>}
          <h1 id="investor-auth-title">{title}</h1>
          {intro && <p className="investor-auth-intro">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}

function AuthStatus({ t, children }) {
  return (
    <AuthLayout t={t} title={t.workspace}>
      <p className="investor-auth-status" role="status">
        {children}
      </p>
    </AuthLayout>
  )
}

function errorKey(error) {
  if (error?.status === 429) return 'limited'
  const known = [
    'invalid_credentials',
    'email_not_confirmed',
    'weak_password',
    'same_password',
  ]
  return known.includes(error?.code) ? error.code : 'generic'
}

function publicMode(requestedMode) {
  return ['register', 'forgot', 'resend'].includes(requestedMode)
    ? requestedMode
    : 'login'
}

function AuthForm({ mode, lang, t, invalidLink, onReset }) {
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const busy = useRef(false)
  const isLogin = mode === 'login'
  const createsPassword = mode === 'register' || mode === 'reset'
  const hasPassword = createsPassword || isLogin
  const canResend =
    investorAuth &&
    (invalidLink ||
      error === 'email_not_confirmed' ||
      (mode === 'register' && notice))

  async function submit(event) {
    event.preventDefault()
    if (!investorAuth || busy.current) return

    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '').trim()
    const name = String(form.get('name') || '').trim()
    const password = String(form.get('password') || '')
    setError('')
    setNotice('')
    if (mode === 'register' && !name) return setError('invalidName')
    if (createsPassword && password.length < MIN_PASSWORD)
      return setError('minimum')
    if (createsPassword && password !== form.get('confirm'))
      return setError('mismatch')

    busy.current = true
    setPending(true)
    try {
      if (isLogin) {
        const result = await investorAuth.signInWithPassword({
          email,
          password,
        })
        if (result.error) throw result.error
      } else if (mode === 'register') {
        const result = await investorAuth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: investorCallback(lang),
            data: { full_name: name },
          },
        })
        if (result.error) throw result.error
        if (!result.data.session) setNotice(t.emailNotice)
      } else if (mode === 'forgot') {
        const result = await investorAuth.resetPasswordForEmail(email, {
          redirectTo: investorCallback(lang),
        })
        if (result.error && result.error.status !== 429) throw result.error
        setNotice(result.error ? t.limited : t.resetNotice)
      } else if (mode === 'resend') {
        const result = await investorAuth.resend({
          type: 'signup',
          email,
          options: { emailRedirectTo: investorCallback(lang) },
        })
        if (result.error) throw result.error
        setNotice(t.resendNotice)
      } else {
        const result = await investorAuth.updateUser({ password })
        if (result.error) throw result.error
        onReset()
      }
    } catch (failure) {
      setError(errorKey(failure))
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  const action = {
    login: t.login,
    register: t.register,
    forgot: t.sendReset,
    resend: t.resend,
    reset: t.savePassword,
  }[mode]
  return (
    <AuthLayout t={t} title={t[mode]} intro={t[mode + 'Intro']}>
      <form className="investor-auth-form" onSubmit={submit}>
        {!investorAuth && (
          <p className="investor-auth-feedback" role="status">
            {t.unavailable}
          </p>
        )}
        {mode === 'register' && (
          <label>
            {t.name}
            <input
              name="name"
              autoComplete="name"
              maxLength={100}
              required
              disabled={!investorAuth}
            />
          </label>
        )}
        {mode !== 'reset' && (
          <label>
            {t.email}
            <input
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              maxLength={254}
              required
              disabled={!investorAuth}
            />
          </label>
        )}
        {hasPassword && (
          <label>
            {t.password}
            <input
              name="password"
              type="password"
              dir="ltr"
              minLength={createsPassword ? MIN_PASSWORD : undefined}
              autoComplete={
                createsPassword ? 'new-password' : 'current-password'
              }
              required
              disabled={!investorAuth}
            />
            {createsPassword && <small>{t.minimum}</small>}
          </label>
        )}
        {isLogin && investorAuth && (
          <Link
            className="investor-auth-forgot"
            to={investorLink(lang, 'forgot')}
          >
            {t.forgot}
          </Link>
        )}
        {createsPassword && (
          <label>
            {t.confirm}
            <input
              name="confirm"
              type="password"
              dir="ltr"
              autoComplete="new-password"
              minLength={MIN_PASSWORD}
              required
              disabled={!investorAuth}
            />
          </label>
        )}
        {(error || invalidLink) && (
          <p className="investor-auth-feedback error" role="alert">
            {error ? t[error] : t.invalidLink}
          </p>
        )}
        {notice && (
          <p className="investor-auth-feedback" role="status">
            {notice}
          </p>
        )}
        {canResend && (
          <Link
            className="investor-auth-recovery"
            to={investorLink(lang, 'resend')}
          >
            {t.resend}
          </Link>
        )}
        <button
          type="submit"
          className="btn btn-green"
          disabled={pending || !investorAuth}
        >
          {pending ? t.checking : action}
        </button>
      </form>
      {investorAuth ? (
        isLogin ? (
          <p className="investor-auth-links">
            <span>{t.newInvestor}</span>{' '}
            <Link to={investorLink(lang, 'register')}>{t.register}</Link>
          </p>
        ) : (
          mode !== 'reset' && (
            <p className="investor-auth-links">
              <Link to={investorLink(lang)}>{t.back}</Link>
            </p>
          )
        )
      ) : (
        <nav className="investor-auth-links" aria-label={t.workspace}>
          <Link to="/contact">{t.contact}</Link>
          <Link to="/opportunities">{t.browse}</Link>
        </nav>
      )}
    </AuthLayout>
  )
}

function EmailCallback({ lang, t }) {
  const location = useLocation()
  const navigate = useNavigate()
  const code = new URLSearchParams(location.search).get('code')
  const exchange = useRef(null)

  useEffect(() => {
    let active = true
    const base = investorLink(lang)
    if (!code) {
      navigate(base + '&link=expired', { replace: true })
      return
    }
    if (exchange.current?.code !== code) {
      exchange.current = {
        code,
        task: investorAuth.exchangeCodeForSession(code),
      }
    }
    exchange.current.task
      .then(({ data, error }) => {
        if (!active) return
        if (error || !data.session || !data.user) {
          navigate(base + '&link=expired', { replace: true })
          return
        }
        const recovery = data.redirectType === 'recovery'
        setRecoveryUser(recovery ? data.user.id : null)
        navigate(investorLink(lang, recovery ? 'reset' : undefined), {
          replace: true,
        })
      })
      .catch(() => {
        if (active) navigate(base + '&link=expired', { replace: true })
      })
    return () => {
      active = false
    }
  }, [code, lang, navigate])

  return <AuthStatus t={t}>{t.verifying}</AuthStatus>
}

function SignedInGate({ lang, t }) {
  const location = useLocation()
  const navigate = useNavigate()
  const search = new URLSearchParams(location.search)
  const requestedMode = search.get('mode')
  const [session, setSession] = useState(undefined)
  const [verified, setVerified] = useState(null)
  const [retry, setRetry] = useState(0)
  const token = session?.access_token
  const user = token && verified?.token === token ? verified.user : null

  useEffect(() => {
    const { data } = investorAuth.onAuthStateChange((event, nextSession) => {
      if (event === 'SIGNED_OUT') setRecoveryUser(null)
      setSession(nextSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!token) return
    let active = true
    investorAuth
      .getUser(token)
      .then(({ data, error }) => {
        if (active) setVerified({ token, user: data?.user, error })
      })
      .catch((error) => {
        if (active) setVerified({ token, user: null, error })
      })
    return () => {
      active = false
    }
  }, [token, retry])

  if (session === undefined || (token && verified?.token !== token)) {
    return <AuthStatus t={t}>{t.checking}</AuthStatus>
  }
  if (token && verified?.error) {
    return (
      <AuthLayout t={t} title={t.workspace} intro={t.sessionError}>
        <div className="investor-auth-links">
          <button
            type="button"
            className="btn btn-green"
            onClick={() => {
              setVerified(null)
              setRetry((count) => count + 1)
            }}
          >
            {t.retry}
          </button>
          <Link to="/opportunities">{t.browse}</Link>
        </div>
      </AuthLayout>
    )
  }
  if (user?.email_confirmed_at && isRecovering(user.id)) {
    return (
      <AuthForm
        mode="reset"
        key="reset"
        lang={lang}
        t={t}
        onReset={() => {
          setRecoveryUser(null)
          navigate(investorLink(lang), { replace: true })
        }}
      />
    )
  }
  if (user?.email_confirmed_at)
    return (
      <InvestorWorkspace
        lang={lang}
        user={user}
        onSignOut={() => investorAuth.signOut({ scope: 'local' })}
      />
    )

  const mode = publicMode(requestedMode)
  return (
    <AuthForm
      key={mode}
      mode={mode}
      lang={lang}
      t={t}
      invalidLink={
        search.get('link') === 'expired' || requestedMode === 'reset'
      }
    />
  )
}

export default function InvestorAccess({ lang }) {
  const { pathname, search } = useLocation()
  const t = lang === 'ar' ? labels.ar : labels.en
  if (!investorAuth) {
    const mode = publicMode(new URLSearchParams(search).get('mode'))
    return <AuthForm key={mode} mode={mode} lang={lang} t={t} />
  }
  return pathname === '/investor/auth/callback' ? (
    <EmailCallback lang={lang} t={t} />
  ) : (
    <SignedInGate lang={lang} t={t} />
  )
}
