import { useEffect } from 'react'

const SITE = 'Joseph Moleke Mokhampane'

/** Sets the browser tab title for the current page. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Software Developer · Cloud & DevOps`
  }, [title])
}
