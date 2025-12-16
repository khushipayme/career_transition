import { Briefcase } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Briefcase className="w-6 h-6" />
            <span className="font-bold text-xl">Career Transition Hub</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Career Transition Hub. Empowering career transitions.
          </p>
        </div>
      </div>
    </footer>
  )
}

