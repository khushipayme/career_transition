'use client'

import Link from 'next/link'
import { CheckCircle2, ClipboardList, Compass, GraduationCap, Sparkles } from 'lucide-react'
import { careerDomains } from '@/data/careerDomains'
import { useProgress } from '@/components/ProgressProvider'

export default function DashboardPage() {
  const { selectedCareerId, completedResources, quizResults } = useProgress()
  const selectedDomain = careerDomains.find((d) => d.id === selectedCareerId)

  const totalResources = selectedDomain
    ? selectedDomain.phases.reduce(
        (sum, phase) => sum + phase.topics.reduce((tSum, topic) => tSum + topic.resources.length, 0),
        0
      )
    : 0

  const completedCount = selectedDomain
    ? Object.keys(completedResources).filter((key) => key.startsWith(selectedDomain.id)).length
    : 0

  const completionPct = totalResources ? Math.round((completedCount / totalResources) * 100) : 0

  const nextItems =
    selectedDomain?.phases
      .flatMap((phase, phaseIndex) =>
        phase.topics.flatMap((topic, topicIndex) =>
          topic.resources.map((resource, resourceIndex) => ({
            title: resource.title,
            phase: phase.name,
            topic: topic.title,
            key: `${selectedDomain.id}-p${phaseIndex}-t${topicIndex}-r${resourceIndex}`,
          }))
        )
      )
      .filter((item) => !completedResources[item.key])
      .slice(0, 5) ?? []

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <Sparkles className="h-6 w-6 text-primary-600" />
          <h1 className="text-3xl font-bold text-gray-900">Your Journey Dashboard</h1>
        </div>

        {!selectedDomain ? (
          <div className="rounded-xl border border-dashed border-primary-200 bg-white p-8 text-center shadow-sm">
            <p className="text-lg text-gray-700 mb-4">Choose a career path to start tracking progress.</p>
            <Link
              href="/#domains"
              className="inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
            >
              <Compass className="h-4 w-4" />
              Browse career paths
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-primary-100">Selected career</p>
                  <h2 className="text-2xl font-bold">{selectedDomain.name}</h2>
                  <p className="text-primary-100 mt-1 max-w-2xl">{selectedDomain.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-primary-100">Overall progress</p>
                  <p className="text-3xl font-bold">{completionPct}%</p>
                  <p className="text-sm text-primary-100">
                    {completedCount} of {totalResources} resources completed
                  </p>
                </div>
              </div>
              <div className="mt-4 h-2 w-full rounded-full bg-white/20">
                <div
                  className="h-2 rounded-full bg-white"
                  style={{ width: `${completionPct}%` }}
                ></div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <ClipboardList className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Up next</h3>
                </div>
                {nextItems.length === 0 ? (
                  <p className="text-sm text-gray-600">All resources are marked completed. Great job!</p>
                ) : (
                  <ul className="space-y-3">
                    {nextItems.map((item) => (
                      <li key={item.key} className="rounded-md border border-gray-100 p-3">
                        <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-600">
                          {item.phase} • {item.topic}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-semibold text-gray-900">Recent quiz results</h3>
                </div>
                {Object.keys(quizResults).filter((key) => key.startsWith(selectedDomain.id)).length === 0 ? (
                  <p className="text-sm text-gray-600">Complete a quick MCQ to see your scores here.</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {Object.entries(quizResults)
                      .filter(([key]) => key.startsWith(selectedDomain.id))
                      .sort((a, b) => (a[1].timestamp > b[1].timestamp ? -1 : 1))
                      .slice(0, 6)
                      .map(([key, result]) => (
                        <div key={key} className="flex items-center justify-between rounded-md border border-gray-100 p-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary-600" />
                            <p className="text-sm font-semibold text-gray-800">{key.split('-r').shift()}</p>
                          </div>
                          <span className="text-sm font-semibold text-primary-700">
                            {result.score}/{result.total}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <Compass className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-semibold text-gray-900">Need a different path?</h3>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Explore other careers or restart your journey at any time.
              </p>
              <Link
                href="/#domains"
                className="inline-flex items-center gap-2 rounded-md bg-primary-50 px-3 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
              >
                <Compass className="h-4 w-4" />
                Browse career paths
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}








