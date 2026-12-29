import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_CAREERS_API_URL?.trim().replace(/\/+$/, '')

// Openings published in ASS (the HR system), read when the page opens. Without
// VITE_CAREERS_API_URL, or when ASS can't be reached, the list stays empty and the page keeps
// its general text.
export function useOpenings() {
  const [openings, setOpenings] = useState([])

  useEffect(() => {
    if (!API_URL) return
    const controller = new AbortController()
    fetch(`${API_URL}/api/public/careers?site=armada`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Careers API answered ${response.status}`)
        return response.json()
      })
      .then(({ items }) => setOpenings(items))
      .catch((error) => {
        if (error.name !== 'AbortError') console.error(error)
      })
    return () => controller.abort()
  }, [])

  return openings
}
