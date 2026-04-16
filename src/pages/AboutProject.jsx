import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'

// Informational page describing the CareerForge Pro project
export default function AboutProject() {
  const navigate = useNavigate()

  return (
    <div className="prose prose-invert max-w-4xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold">About CareerForge Pro</h1>
        <p className="mt-2 text-xl text-slate-300">Build your resume and portfolio in one powerful platform</p>
      </section>

      {/* Project overview */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
        <p>CareerForge Pro was created to simplify the job-seeking process. Instead of juggling multiple tools, you can maintain your resume and portfolio in a single app. We solve the problem of scattered professional representations by providing one unified experience.</p>
      </section>

      {/* Features cards */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Resume Builder','Portfolio Builder','Template Selection','GitHub Import','Theme Switch','Analytics Dashboard','Public Portfolio Link','PDF Download'].map(f=> (
            <div key={f} className="bg-slate-800 p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-medium">{f}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">How It Works</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Enter your details</li>
          <li>Choose template</li>
          <li>Preview</li>
          <li>Download &amp; Share</li>
        </ol>
      </section>

      {/* Tech stack */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Tech Stack</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>React</li>
          <li>Context API</li>
          <li>React Router</li>
          <li>Tailwind CSS</li>
          <li>GitHub API</li>
          <li>html2pdf.js</li>
        </ul>
      </section>

      {/* CTA */}
      <section className="text-center">
        <Button onClick={()=>navigate('/dashboard')} className="px-8 py-3 text-lg">
          Start Building Now
        </Button>
      </section>
    </div>
  )
}
