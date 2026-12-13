// Runs only on the server. Never expose these credentials in the browser.
const RECIPIENT = 'info@blf-sy.org'
const TITLES = { contact: 'Contact', membership: 'Membership', volunteer: 'Volunteer', event_registration: 'Event registration', investment: 'Investment' }

async function rpc(env, name, body) {
  const response = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error(`Database request failed (${response.status})`)
  return response.status === 204 ? null : response.json()
}

export async function processFormNotifications(env) {
  if (!env.RESEND_API_KEY || !env.SUPABASE_SERVICE_ROLE_KEY || !env.SUPABASE_URL) return

  // A null MX explicitly means that the domain cannot receive email. Keep
  // submissions queued until a real receiving provider has been configured.
  const lookup = await fetch('https://cloudflare-dns.com/dns-query?name=blf-sy.org&type=MX', { headers: { Accept: 'application/dns-json' } })
  if (!lookup.ok) return
  const dns = await lookup.json()
  if (dns.Status !== 0 || !dns.Answer?.some((r) => r.type === 15 && !/^\d+\s+\.?$/.test(r.data.trim()))) return

  const jobs = await rpc(env, 'claim_form_notifications', { batch_size: 10 })
  for (const job of jobs) {
    try {
      const fields = [
        ['Name', job.full_name], ['Email', job.email], ['Company', job.company],
        ['Location', job.location], ['Subject', job.subject], ['Message', job.message],
        ['Details', Object.keys(job.details || {}).length ? JSON.stringify(job.details, null, 2) : ''],
        ['Opportunity ID', job.opportunity_id], ['Event ID', job.event_id], ['Submission ID', job.id],
      ]
      const text = fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n\n')
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': `blf-form/${job.id}` },
        body: JSON.stringify({ from: 'BLF <notifications@blf-sy.org>', to: [RECIPIENT], reply_to: job.email, subject: `BLF | ${TITLES[job.kind] || 'Website submission'}`, text }),
      })
      if (!response.ok) throw new Error(`Email provider rejected request (${response.status})`)
      await rpc(env, 'finish_form_notification', { p_id: job.id, p_sent: true })
    } catch (error) {
      await rpc(env, 'finish_form_notification', { p_id: job.id, p_sent: false, p_error: error instanceof Error ? error.message : 'Delivery failed' })
    }
  }
}
