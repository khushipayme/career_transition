import Link from 'next/link'
import { ArrowRight, Target, BookOpen, Clock, TrendingUp } from 'lucide-react'
import { careerDomains } from '@/data/careerDomains'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Transform Your Career
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
            Discover structured roadmaps, curated resources, and timelines to successfully transition into your dream career
          </p>
          <Link
            href="#domains"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Career Paths
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Why Choose Our Roadmaps?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100">
              <Target className="w-12 h-12 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Clear Goals</h3>
              <p className="text-gray-600">Well-defined milestones and objectives for each career path</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Curated Resources</h3>
              <p className="text-gray-600">Hand-picked courses, books, and tutorials from trusted sources</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100">
              <Clock className="w-12 h-12 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Timeline Guidance</h3>
              <p className="text-gray-600">Realistic timelines to help you plan your transition journey</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary-600" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Progressive Learning</h3>
              <p className="text-gray-600">Step-by-step progression from beginner to advanced topics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Domains Section */}
      <section id="domains" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-900">
            Choose Your Career Path
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Select a domain to explore detailed roadmaps, resources, and timelines tailored for career transition
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerDomains.map((domain) => {
              const Icon = domain.icon
              return (
              <Link
                key={domain.id}
                href={`/roadmap/${domain.id}`}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                  <Icon className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                    {domain.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{domain.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {domain.duration} timeline
                    </span>
                    <ArrowRight className="w-5 h-5 text-primary-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

