const preferenceKey = 'blf-lang'

function supported(value) {
  return value === 'en' || value === 'ar'
}

export function initialLanguage() {
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (supported(requested)) return requested

  try {
    const saved = localStorage.getItem(preferenceKey)
    return supported(saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem(preferenceKey, language)
  } catch {
    // The language still changes for the current page when storage is blocked.
  }
}
