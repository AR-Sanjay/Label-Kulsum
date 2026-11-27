
import { useEffect } from 'react'

export function useSeo(title: string, desc: string) {
  useEffect(() => {
    const pageTitle = `${title} | LABEL KULSUM`

    document.title = pageTitle

    const updateMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute('content', content)
    }

    updateMeta('meta[name="description"]', desc)

    updateMeta('meta[property="og:title"]', pageTitle)
    updateMeta('meta[property="og:description"]', desc)

    updateMeta('meta[name="twitter:title"]', pageTitle)
    updateMeta('meta[name="twitter:description"]', desc)
  }, [title, desc])
}
