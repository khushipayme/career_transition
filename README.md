# Career Transition Website

A modern, responsive website built with Next.js to help users transition between different career domains. The site provides structured roadmaps, curated resources, and timelines for various career paths including Product Management, Backend Development, Data Science, AI/ML, Frontend Development, and DevOps.

## Features

- 🎯 **Structured Roadmaps**: Step-by-step learning paths organized into phases
- 📚 **Curated Resources**: Hand-picked courses, books, articles, and tools for each topic
- ⏱️ **Timeline Guidance**: Realistic timelines to help plan your career transition
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI/UX**: Clean, intuitive interface following best practices
- 🔗 **Resource Links**: Direct links to external resources for easy access

## Career Domains

- **Product Management**: Learn to build products users love
- **Backend Development**: Master server-side development and APIs
- **Data Science**: Analyze data and extract insights
- **AI & Machine Learning**: Build intelligent systems
- **Frontend Development**: Create beautiful user interfaces
- **DevOps**: Automate infrastructure and deploy applications
- **Project Management**: Lead teams and deliver projects predictably
- **Digital Marketing**: Grow audiences with campaigns and analytics

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Home page with career domain selection
│   ├── roadmap/
│   │   └── [id]/
│   │       └── page.tsx    # Dynamic roadmap pages
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Footer.tsx          # Footer component
│   └── RoadmapTimeline.tsx # Roadmap timeline component
├── data/
│   └── careerDomains.ts    # Career domain data and roadmaps
└── package.json
```

## Building for Production

```bash
npm run build
npm start
```

## License

MIT

