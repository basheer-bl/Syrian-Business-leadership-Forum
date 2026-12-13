import { useRef, useState } from 'react'
import { supabase } from '../investor/investorAuth.js'

export function useSubmission(kind, lang) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const running = useRef(false)
  async function submit(form, extra = {}) {
    if (running.current) return false
    running.current = true
    setPending(true)
    setError('')
    try {
      if (!supabase) throw new Error('unavailable')
      const data = new FormData(form)
      const result = await supabase.rpc('submit_public_form', {
        p_kind: kind,
        p_name: String(data.get('name') || '').trim(),
        p_email: String(data.get('email') || '').trim(),
        p_company: String(data.get('company') || '').trim(),
        p_location: String(
          data.get('location') || data.get('governorate') || '',
        ).trim(),
        p_subject: extra.subject || '',
        p_message: String(data.get('message') || '').trim(),
        p_details: extra.details || {},
        p_opportunity_id: extra.opportunityId || null,
        p_event_id: extra.eventId || null,
      })
      if (result.error) throw result.error
      return true
    } catch {
      setError(
        lang === 'ar'
          ? 'تعذّر إرسال الطلب. يرجى المحاولة مجدداً.'
          : 'Your request could not be sent. Please try again.',
      )
      return false
    } finally {
      running.current = false
      setPending(false)
    }
  }
  return { submit, pending, error }
}

export function SubmissionError({ message }) {
  return message ? (
    <p className="network-form-alert" role="alert">
      {message}
    </p>
  ) : null
}
