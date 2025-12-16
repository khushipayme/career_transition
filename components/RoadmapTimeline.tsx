'use client'

import Link from 'next/link'
import { CheckCircle2, Circle, ExternalLink, BookOpen, Video, FileText, Wrench, GraduationCap } from 'lucide-react'
import { Phase, Resource } from '@/data/careerDomains'
import { buildResourceKey, useProgress } from './ProgressProvider'

interface RoadmapTimelineProps {
  phases: Phase[]
  careerId: string
}

const getResourceIcon = (type: Resource['type']) => {
  switch (type) {
    case 'course':
      return <GraduationCap className="w-4 h-4" />
    case 'book':
      return <BookOpen className="w-4 h-4" />
    case 'video':
      return <Video className="w-4 h-4" />
    case 'article':
      return <FileText className="w-4 h-4" />
    case 'tool':
      return <Wrench className="w-4 h-4" />
    default:
      return <ExternalLink className="w-4 h-4" />
  }
}

export default function RoadmapTimeline({ phases, careerId }: RoadmapTimelineProps) {
  const { completedResources, toggleResource } = useProgress()

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="space-y-12">
        {phases.map((phase, phaseIndex) => (
          <div key={phaseIndex} className="relative">
            {/* Phase Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {phaseIndex + 1}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{phase.name}</h2>
                <p className="text-gray-600">Duration: {phase.duration}</p>
              </div>
            </div>

            {/* Topics */}
            <div className="ml-6 border-l-2 border-primary-200 pl-8 space-y-8">
              {phase.topics.map((topic, topicIndex) => (
                <div key={topicIndex} className="relative">
                  {/* Topic Timeline Dot */}
                  <div className="absolute -left-[41px] top-2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white"></div>
                  
                  {/* Topic Content */}
                  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{topic.title}</h3>
                        <p className="text-gray-600 mb-3">{topic.description}</p>
                        <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                          {topic.duration}
                        </span>
                      </div>
                    </div>

                    {/* Resources */}
                    {topic.resources.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="text-sm font-semibold text-gray-700 mb-3">Resources:</h4>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {topic.resources.map((resource, resourceIndex) => {
                            const resourceKey = buildResourceKey(
                              careerId,
                              phaseIndex,
                              topicIndex,
                              resourceIndex
                            )
                            const completed = completedResources[resourceKey]

                            return (
                              <div
                                key={resourceIndex}
                                className="rounded-md border border-gray-200 p-3 hover:border-primary-200 transition"
                              >
                                <div className="flex items-start gap-2">
                                  <span className="text-primary-600">
                                    {getResourceIcon(resource.type)}
                                  </span>
                                  <div className="flex-1">
                                    <a
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-2 text-sm text-gray-800 hover:text-primary-700 transition-colors"
                                    >
                                      {resource.title}
                                      <ExternalLink className="w-3 h-3 text-gray-400" />
                                    </a>
                                    <div className="mt-2 flex items-center gap-2">
                                      <button
                                        type="button"
                                        onClick={() => toggleResource(resourceKey)}
                                        className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition ${
                                          completed
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                                        }`}
                                      >
                                        <CheckCircle2 className="h-4 w-4" />
                                        {completed ? 'Completed' : 'Mark done'}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  <Link
                                    href={`/quiz/${careerId}/${phaseIndex}/${topicIndex}/${resourceIndex}`}
                                    className="inline-flex items-center gap-2 rounded-md border border-primary-200 px-3 py-2 text-xs font-semibold text-primary-700 transition hover:bg-primary-50"
                                  >
                                    Take MCQ test
                                    <ExternalLink className="h-3 w-3" />
                                  </Link>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

