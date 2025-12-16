'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type ProgressState = {
  selectedCareerId: string | null
  completedResources: Record<string, boolean>
  quizResults: Record<
    string,
    {
      score: number
      total: number
      timestamp: string
    }
  >
}

type ProgressContextValue = ProgressState & {
  selectCareer: (careerId: string) => void
  toggleResource: (resourceKey: string) => void
  saveQuizResult: (resourceKey: string, score: number, total: number) => void
}

const STORAGE_KEY = 'career-journey-progress'

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined)

const defaultState: ProgressState = {
  selectedCareerId: null,
  completedResources: {},
  quizResults: {},
}

export const buildResourceKey = (
  careerId: string,
  phaseIndex: number,
  topicIndex: number,
  resourceIndex: number
) => `${careerId}-p${phaseIndex}-t${topicIndex}-r${resourceIndex}`

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressState>(defaultState)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setState({ ...defaultState, ...JSON.parse(stored) })
      }
    } catch (error) {
      console.warn('Unable to read stored progress', error)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      console.warn('Unable to persist progress', error)
    }
  }, [state])

  const value: ProgressContextValue = useMemo(
    () => ({
      ...state,
      selectCareer: (careerId: string) =>
        setState((prev) => ({
          ...prev,
          selectedCareerId: careerId,
        })),
      toggleResource: (resourceKey: string) =>
        setState((prev) => ({
          ...prev,
          completedResources: {
            ...prev.completedResources,
            [resourceKey]: !prev.completedResources[resourceKey],
          },
        })),
      saveQuizResult: (resourceKey: string, score: number, total: number) =>
        setState((prev) => ({
          ...prev,
          quizResults: {
            ...prev.quizResults,
            [resourceKey]: {
              score,
              total,
              timestamp: new Date().toISOString(),
            },
          },
        })),
    }),
    [state]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress must be used within ProgressProvider')
  }
  return ctx
}








