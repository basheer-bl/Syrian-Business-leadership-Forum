// Only these public, RLS-protected fields may be read by the assistant.
const catalogues = {
  opportunities: { table: 'opportunities' },
  projects: { table: 'opportunities' },
  programs: { table: 'programs' },
  events: { table: 'events' },
  news: { table: 'articles' },
}

export async function publishedTitles(env, topic, ar, fetcher = fetch) {
  const entry = catalogues[topic]
  if (!entry || !env.PUBLIC_CATALOGUE_URL || !env.PUBLIC_CATALOGUE_KEY) return null
  try {
    const url = new URL('/rest/v1/' + entry.table, env.PUBLIC_CATALOGUE_URL)
    url.searchParams.set('select', ar ? 'title_ar' : 'title_en')
    url.searchParams.set('status', 'eq.published')
    url.searchParams.set('order', 'created_at.desc')
    url.searchParams.set('limit', '3')
    const response = await fetcher(url, {
      headers: { apikey: env.PUBLIC_CATALOGUE_KEY, Authorization: 'Bearer ' + env.PUBLIC_CATALOGUE_KEY },
      signal: AbortSignal.timeout(3000),
    })
    if (!response.ok) return null
    const rows = await response.json()
    if (!Array.isArray(rows)) return null
    const titles = rows.map((row) => row[ar ? 'title_ar' : 'title_en'])
      .filter((title) => typeof title === 'string' && title.trim())
      .map((title) => title.trim().slice(0, 120))
    return titles.length
      ? (ar ? '\n\nمن المنشور حالياً: ' : '\n\nRecently published: ') + titles.join(ar ? '، ' : ', ')
      : (ar ? '\n\nلا توجد عناصر منشورة في هذا القسم حالياً.' : '\n\nThere are no published items in this section at the moment.')
  } catch {
    return null
  }
}
