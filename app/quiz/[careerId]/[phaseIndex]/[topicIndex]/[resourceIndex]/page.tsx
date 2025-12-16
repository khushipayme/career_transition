'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AlertCircle, CheckCircle2, Circle, Home, RefreshCw } from 'lucide-react'
import { careerDomains } from '@/data/careerDomains'
import { buildResourceKey, useProgress } from '@/components/ProgressProvider'

type Question = {
  prompt: string
  options: string[]
  answer: string
}

const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5)

const buildQuestions = (
  careerName: string,
  phaseName: string,
  topicTitle: string,
  topicDescription: string,
  topicDuration: string,
  resourceTitle: string,
  resourceType: string
): Question[] => {
  const typeOptions = shuffle(['course', 'book', 'article', 'video', 'tool', resourceType]).slice(0, 4)
  const durationOptions = shuffle([
    topicDuration,
    '1 week',
    '2 weeks',
    '3 weeks',
    '4 weeks',
    '6 weeks',
    '8 weeks',
  ]).slice(0, 4)
  const phaseOptions = shuffle([phaseName, 'Foundation', 'Intermediate', 'Advanced', 'Capstone']).slice(0, 4)
  const careerOptions = shuffle([careerName, 'Product Management', 'Data Science', 'Backend Development', 'AI & ML']).slice(0, 4)
  const topicOptions = shuffle([topicTitle, 'System Design Basics', 'Marketing Funnels', 'Agile Delivery']).slice(0, 4)
  const trackingOptions = shuffle([
    'Use the dashboard progress bar',
    'Keep a paper checklist only',
    'Rely on memory',
    'Never track progress',
  ])
  const followUpOptions = shuffle([
    'Mark the resource done and take the MCQ',
    'Skip directly to the next career',
    'Restart the entire roadmap',
    'Ignore and move on',
  ])
  const practiceOptions = shuffle([
    'Reinforces learning and checks understanding',
    'It slows you down',
    'It replaces doing projects',
    'It is optional and rarely helpful',
  ])
  const timingOptions = shuffle([
    'Right after completing the resource',
    'Only at the very end of the roadmap',
    'Never, tests are optional',
    'Before starting the topic',
  ])
  const applyOptions = shuffle([
    'Try a small project or exercise',
    'Wait a month before applying skills',
    'Only read more theory',
    'Avoid practice to save time',
  ])

  const questions: Question[] = [
    { prompt: `What format is "${resourceTitle}"?`, options: typeOptions, answer: resourceType },
    { prompt: `Which topic does this resource belong to?`, options: topicOptions, answer: topicTitle },
    { prompt: `How long is the "${topicTitle}" topic planned for?`, options: durationOptions, answer: topicDuration },
    { prompt: `Which phase covers this resource?`, options: phaseOptions, answer: phaseName },
    { prompt: `Which career path is this resource part of?`, options: careerOptions, answer: careerName },
    { prompt: `What is the focus of this topic?`, options: shuffle([topicDescription, 'Unrelated finance basics', 'Physical fitness planning', 'Creative writing techniques']).slice(0, 4), answer: topicDescription },
    { prompt: `What should you do after finishing "${resourceTitle}"?`, options: followUpOptions, answer: 'Mark the resource done and take the MCQ' },
    { prompt: `Why is practice important for this topic?`, options: practiceOptions, answer: 'Reinforces learning and checks understanding' },
    { prompt: `When should you take this test?`, options: timingOptions, answer: 'Right after completing the resource' },
    { prompt: `Best way to track your progress?`, options: trackingOptions, answer: 'Use the dashboard progress bar' },
    { prompt: `How should you apply what you learned?`, options: applyOptions, answer: 'Try a small project or exercise' },
  ]

  // Ensure exactly 10 questions by slicing (we added 11 to avoid duplicates if slice removes)
  return questions.slice(0, 10)
}

interface PageProps {
  params: {
    careerId: string
    phaseIndex: string
    topicIndex: string
    resourceIndex: string
  }
}

export default function QuizPage({ params }: PageProps) {
  const router = useRouter()
  const { careerId, phaseIndex, topicIndex, resourceIndex } = params
  const domain = careerDomains.find((d) => d.id === careerId)

  const phaseIdx = Number(phaseIndex)
  const topicIdx = Number(topicIndex)
  const resourceIdx = Number(resourceIndex)

  if (!domain || Number.isNaN(phaseIdx) || Number.isNaN(topicIdx) || Number.isNaN(resourceIdx)) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 max-w-md text-center">
          <div className="flex justify-center mb-3">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Quiz not found</h1>
          <p className="text-sm text-gray-600 mt-2">Please return to the roadmap and try again.</p>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <Home className="h-4 w-4" />
            Go home
          </button>
        </div>
      </div>
    )
  }

  const phase = domain.phases[phaseIdx]
  const topic = phase?.topics[topicIdx]
  const resource = topic?.resources[resourceIdx]

  if (!phase || !topic || !resource) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 max-w-md text-center">
          <div className="flex justify-center mb-3">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h1 className="text-xl font-semibold text-gray-900">Quiz not available</h1>
          <p className="text-sm text-gray-600 mt-2">This resource could not be loaded.</p>
          <button
            type="button"
            onClick={() => router.push(`/roadmap/${careerId}`)}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700"
          >
            <Home className="h-4 w-4" />
            Back to roadmap
          </button>
        </div>
      </div>
    )
  }

  const questions = useMemo(
    () =>
      buildQuestions(
        domain.name,
        phase.name,
        topic.title,
        topic.description,
        topic.duration,
        resource.title,
        resource.type
      ),
    [domain.name, phase.name, topic.title, topic.description, topic.duration, resource.title, resource.type]
  )

  const resourceKey = buildResourceKey(domain.id, phaseIdx, topicIdx, resourceIdx)
  const { saveQuizResult, quizResults } = useProgress()

  const stored = quizResults[resourceKey]
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState<number | null>(stored ? stored.score : null)

  const submit = () => {
    let currentScore = 0
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) currentScore += 1
    })
    setScore(currentScore)
    saveQuizResult(resourceKey, currentScore, questions.length)
    setSubmitted(true)
  }

  const reset = () => {
    setAnswers({})
    setSubmitted(false)
    setScore(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push(`/roadmap/${domain.id}`)}
            className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-700 shadow-sm border border-gray-200 hover:bg-gray-50"
          >
            <Home className="h-4 w-4" />
            Back to roadmap
          </button>
          <span className="text-sm text-gray-500">•</span>
          <p className="text-sm text-gray-600">
            {domain.name} / {phase.name} / {topic.title}
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-primary-600 font-semibold uppercase tracking-wide">MCQ Test</p>
              <h1 className="text-2xl font-bold text-gray-900 mt-1">{resource.title}</h1>
              <p className="text-sm text-gray-600 mt-1">10 questions • shows score on submit</p>
            </div>
            {score !== null && (
              <div className="rounded-lg bg-primary-50 px-4 py-2 text-primary-800 text-sm font-semibold">
                Score: {score}/{questions.length}
              </div>
            )}
          </div>

          <div className="mt-6 space-y-5">
            {questions.map((q, idx) => (
              <div key={q.prompt} className="rounded-lg border border-gray-200 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Q{idx + 1}. {q.prompt}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const isSelected = answers[idx] === opt
                    const isCorrect = submitted && opt === q.answer
                    const isIncorrect = submitted && isSelected && opt !== q.answer
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [idx]: opt }))}
                        className={`flex items-center gap-2 rounded-md border px-3 py-2 text-left text-sm transition ${
                          isSelected
                            ? 'border-primary-500 bg-primary-50 text-primary-800'
                            : 'border-gray-200 hover:border-primary-200'
                        } ${isCorrect ? 'border-green-500 bg-green-50 text-green-700' : ''} ${
                          isIncorrect ? 'border-red-400 bg-red-50 text-red-700' : ''
                        }`}
                      >
                        {submitted ? (
                          isCorrect ? (
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                          ) : (
                            <Circle className="h-4 w-4 text-gray-400" />
                          )
                        ) : (
                          <Circle className="h-4 w-4 text-gray-400" />
                        )}
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={submit}
              disabled={Object.keys(answers).length !== questions.length || submitted}
              className="inline-flex items-center justify-center rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:bg-primary-300"
            >
              Submit test
            </button>
            {submitted && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-md border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
              >
                <RefreshCw className="h-4 w-4" />
                Retake test
              </button>
            )}
            {score !== null && (
              <span className="text-sm font-semibold text-primary-700">
                Your score: {score}/{questions.length}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex justify-between text-sm text-gray-600">
          <Link href={`/roadmap/${domain.id}`} className="text-primary-700 font-semibold hover:underline">
            Back to roadmap
          </Link>
          <Link href="/dashboard" className="text-primary-700 font-semibold hover:underline">
            View dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}








