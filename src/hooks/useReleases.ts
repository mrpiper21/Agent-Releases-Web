import { useState, useEffect } from 'react'
import { fetchLatestRelease, parseReleaseDownloads, type ReleaseDownload } from '../services/github'

export function useReleases() {
  const [release, setRelease] = useState<ReleaseDownload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadRelease() {
      try {
        setLoading(true)
        setError(null)
        
        const latestRelease = await fetchLatestRelease()
        
        if (latestRelease) {
          const downloads = parseReleaseDownloads(latestRelease)
          setRelease(downloads)
        } else {
          setError('No releases found')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load releases')
        console.error('Error loading releases:', err)
      } finally {
        setLoading(false)
      }
    }

    loadRelease()
  }, [])

  return { release, loading, error }
}

