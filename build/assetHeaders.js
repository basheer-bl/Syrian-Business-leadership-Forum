function supabaseOrigin(value) {
  if (!value) return ''

  const url = new URL(value)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/'
  ) {
    throw new Error(
      'VITE_SUPABASE_URL must be the HTTPS origin of the Supabase project.',
    )
  }
  return url.origin
}

export function assetHeaders(supabaseUrl) {
  const connect = ["'self'", supabaseOrigin(supabaseUrl)]
    .filter(Boolean)
    .join(' ')
  const policy = [
    "default-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    `connect-src ${connect}`,
  ].join('; ')

  return {
    name: 'blf-asset-headers',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: '_headers',
        source: [
          '/*',
          `  Content-Security-Policy: ${policy}`,
          '  X-Content-Type-Options: nosniff',
          '  X-Frame-Options: DENY',
          '  Referrer-Policy: no-referrer',
          '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
          '',
          '/build/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
          '/media/v1/*',
          '  Cache-Control: public, max-age=31536000, immutable',
          '',
        ].join('\n'),
      })
    },
  }
}
