'use client'

import { CheckCircle2 } from 'lucide-react'
import { useProgress } from './ProgressProvider'

export default function RoadmapActions({
  careerId,
  careerName,
}: {
  careerId: string
  careerName: string
}) {
  const { selectedCareerId, selectCareer } = useProgress()
  const isSelected = selectedCareerId === careerId

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => selectCareer(careerId)}
        className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition ${
          isSelected
            ? 'bg-white text-primary-700 shadow-inner'
            : 'bg-white/20 text-white border border-white/40 hover:bg-white/30'
        }`}
      >
        {isSelected ? <CheckCircle2 className="h-4 w-4" /> : null}
        {isSelected ? 'Career selected' : `Set ${careerName} as my path`}
      </button>
    </div>
  )
}








