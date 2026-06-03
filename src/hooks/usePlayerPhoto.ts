import { useState, useEffect } from 'react'

interface WikiSummary {
  thumbnail?: { source: string }
}

const cache = new Map<string, string>()

export function usePlayerPhoto(wikiTitle: string): { url: string; loading: boolean } {
  const [url, setUrl] = useState<string>(cache.get(wikiTitle) ?? '')
  const [loading, setLoading] = useState(!cache.has(wikiTitle) && !!wikiTitle)

  useEffect(() => {
    if (!wikiTitle || cache.has(wikiTitle)) {
      setUrl(cache.get(wikiTitle) ?? '')
      setLoading(false)
      return
    }

    setLoading(true)
    const controller = new AbortController()

    fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`,
      { signal: controller.signal }
    )
      .then(r => r.json() as Promise<WikiSummary>)
      .then(data => {
        const imgUrl = data.thumbnail?.source ?? ''
        cache.set(wikiTitle, imgUrl)
        setUrl(imgUrl)
      })
      .catch(() => {
        cache.set(wikiTitle, '')
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [wikiTitle])

  return { url, loading }
}
