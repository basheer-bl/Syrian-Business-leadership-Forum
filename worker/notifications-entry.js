import { processFormNotifications } from './form-notifications.js'

// A separate background Worker lets the email service be deployed without
// publishing the public website or exposing a network endpoint.
export default {
  scheduled(_event, env, ctx) {
    ctx.waitUntil(processFormNotifications(env))
  },
}
