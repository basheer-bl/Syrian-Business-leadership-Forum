# Form notifications

Contact, membership, volunteer, event registration and investment submissions are saved in Supabase and added to a private delivery queue in the same transaction. The separate `blf-form-notifications` Cloudflare Worker processes that queue every five minutes. It uses Resend and sends to `info@blf-sy.org`; visitors' email addresses are used only as reply-to addresses. Authentication forms, dashboard editing and the assistant are not notification submissions.

## Activation status

The queue migration has been applied and the separate Worker has been deployed with its schedule and encrypted Supabase and Resend secrets. Resend reports the sending domain as verified. The destination mailbox must be created and tested before delivery is relied on. Merely adding an MX record does not prove the specific mailbox exists. Monitor the first deliveries and check the Resend dashboard for bounces. End-to-end delivery has not yet been tested because the destination mailbox does not currently exist.

## Server-side settings

The separate Worker uses `wrangler.notifications.jsonc`. Set `RESEND_API_KEY` (a send-only key restricted to `blf-sy.org`) and `SUPABASE_SERVICE_ROLE_KEY` as Cloudflare Worker secrets. Never place either secret in frontend code, a committed file, or chat. `SUPABASE_URL` is non-secret and configured in the Worker. Deploy this Worker separately from the website. A missing secret leaves submissions queued. Failed provider requests are retried; Resend idempotency keys reduce duplicate delivery during retries.

The Worker checks the domain's MX records before attempting to send, so a missing or null MX leaves the queue untouched. This is only a preliminary safeguard, not proof of mailbox existence. When the sending domain is verified, the mailbox is working, the Worker and secrets are installed, it will process queued and new submissions automatically.

Resend's acceptance of an email is not proof of final inbox delivery. Review delivery and bounce events in Resend after activation. The queue records provider acceptance, not inbox delivery.
