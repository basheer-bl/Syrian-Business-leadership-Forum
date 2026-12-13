import { createClient } from '@supabase/supabase-js'
import { saveLanguage } from '../shared/language.js'

function configuredClient() {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim()
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  if (!url || !key?.startsWith('sb_publishable_')) return null

  try {
    return createClient(url, key, {
      auth: {
        flowType: 'pkce',
        detectSessionInUrl: false,
        storageKey: 'blf-investor-auth',
      },
    })
  } catch {
    return null
  }
}

export const supabase = configuredClient()
export const investorAuth = supabase?.auth ?? null

const recoveryKey = 'blf-investor-recovery'

export function investorLink(lang, mode) {
  const search = new URLSearchParams({ lang })
  if (mode) search.set('mode', mode)
  return '/investor?' + search
}

export function investorCallback(lang) {
  saveLanguage(lang)
  return new URL('/investor/auth/callback', window.location.origin).href
}

export function setRecoveryUser(userId) {
  if (userId) sessionStorage.setItem(recoveryKey, userId)
  else sessionStorage.removeItem(recoveryKey)
}

export function isRecovering(userId) {
  return Boolean(userId && sessionStorage.getItem(recoveryKey) === userId)
}
