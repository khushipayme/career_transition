import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { careerDomains } from '@/data/careerDomains'
import RoadmapTimeline from '@/components/RoadmapTimeline'
import { ArrowLeft, Calendar, Target } from 'lucide-react'
import Link from 'next/link'
import RoadmapActions from '@/components/RoadmapActions'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateStaticParams() {
  return careerDomains.map((domain) => ({
    id: domain.id,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const domain = careerDomains.find((d) => d.id === id)

  if (!domain) {
    return {
      title: 'Career Path Not Found',
    }
  }

  return {
    title: `${domain.name} Roadmap - Career Transition Hub`,
    description: `${domain.description} - Complete roadmap with resources and timeline for transitioning into ${domain.name}`,
  }
}

export default async function RoadmapPage({ params }: PageProps) {
  const { id } = await params
  const domain = careerDomains.find((d) => d.id === id)

  if (!domain) {
    notFound()
  }

  const Icon = domain.icon

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary-100 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Career Paths</span>
          </Link>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
              <Icon className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{domain.name}</h1>
              <p className="text-xl text-primary-100">{domain.description}</p>
            </div>
          </div>

          <div className="mt-4">
            <RoadmapActions careerId={domain.id} careerName={domain.name} />
          </div>

          <div className="flex flex-wrap gap-6 mt-6">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
              <Calendar className="w-5 h-5" />
              <span className="font-medium">Timeline: {domain.duration}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg backdrop-blur-sm">
              <Target className="w-5 h-5" />
              <span className="font-medium">{domain.phases.length} Phases</span>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Content */}
      <div className="py-12">
        <RoadmapTimeline phases={domain.phases} careerId={domain.id} />
      </div>

      {/* Call to Action */}
      <div className="bg-primary-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-primary-100 mb-6">
            Follow this roadmap step by step, and you'll be well on your way to transitioning into {domain.name}
          </p>
          <Link
            href="/#domains"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Other Career Paths
          </Link>
        </div>
      </div>
    </div>
  )
}

