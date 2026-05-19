import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  programmes as fallbackProgrammes,
  milestones as fallbackMilestones,
  calendarEvents as fallbackCalendarEvents,
} from '../data/mockData'

const DEFAULT_REFRESH_MS = 60_000

function sanitizeArray(value) {
  return Array.isArray(value) ? value : []
}

function normalizePayload(payload) {
  const raw = payload?.value && !payload?.programmes ? payload.value : payload
  return {
    programmes: sanitizeArray(raw?.programmes),
    milestones: sanitizeArray(raw?.milestones),
    calendarEvents: sanitizeArray(raw?.calendarEvents),
  }
}

export function useDashboardData() {
  const sharePointDataUrl = import.meta.env.VITE_SHAREPOINT_DATA_URL
  const configuredRefresh = Number(import.meta.env.VITE_SHAREPOINT_REFRESH_MS)
  const refreshMs = Number.isFinite(configuredRefresh) && configuredRefresh > 0 ? configuredRefresh : DEFAULT_REFRESH_MS

  const fallbackData = useMemo(
    () => ({
      programmes: fallbackProgrammes,
      milestones: fallbackMilestones,
      calendarEvents: fallbackCalendarEvents,
    }),
    [],
  )

  const [data, setData] = useState(fallbackData)
  const [source, setSource] = useState(sharePointDataUrl ? 'sharepoint' : 'mock')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [isLoading, setIsLoading] = useState(Boolean(sharePointDataUrl))
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!sharePointDataUrl) {
      setSource('mock')
      setData(fallbackData)
      setLastUpdated(new Date().toISOString())
      setError(null)
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch(sharePointDataUrl, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error(`SharePoint sync failed (${response.status})`)
      }

      const payload = await response.json()
      const normalized = normalizePayload(payload)
      setData({
        programmes: normalized.programmes.length > 0 ? normalized.programmes : fallbackData.programmes,
        milestones: normalized.milestones.length > 0 ? normalized.milestones : fallbackData.milestones,
        calendarEvents: normalized.calendarEvents.length > 0 ? normalized.calendarEvents : fallbackData.calendarEvents,
      })
      setSource('sharepoint')
      setLastUpdated(new Date().toISOString())
      setError(null)
    } catch (err) {
      setSource('mock')
      setData(fallbackData)
      setError(err instanceof Error ? err.message : 'Unable to load SharePoint data.')
    } finally {
      setIsLoading(false)
    }
  }, [fallbackData, sharePointDataUrl])

  useEffect(() => {
    let intervalId
    load()

    if (sharePointDataUrl) {
      intervalId = window.setInterval(() => {
        load()
      }, refreshMs)
    }

    return () => {
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [load, refreshMs, sharePointDataUrl])

  return {
    ...data,
    source,
    lastUpdated,
    isLoading,
    error,
    refresh: load,
  }
}
