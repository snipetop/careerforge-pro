import React from 'react'

const KEYWORDS = ['developer', 'engineer', 'react', 'python', 'data', 'ai']

function computeAts(data) {
  const skills = Array.isArray(data.skills) ? data.skills : []
  const experience = Array.isArray(data.experience) ? data.experience : []
  const projects = Array.isArray(data.projects) ? data.projects : []
  const education = Array.isArray(data.education) ? data.education : []
  const about = (data.personal?.about || data.about || '').toString().toLowerCase()

  const skillsScore = skills.length === 0 ? 0 : skills.length <= 3 ? 10 : skills.length <= 6 ? 20 : 30
  const experienceScore = experience.length === 0 ? 0 : experience.length === 1 ? 10 : experience.length === 2 ? 20 : 25
  const projectScore = projects.length === 0 ? 0 : projects.length === 1 ? 10 : projects.length === 2 ? 15 : 20
  const educationScore = education.length > 0 ? 15 : 0

  const keywordMatches = KEYWORDS.reduce((count, keyword) => (
    about.includes(keyword) ? count + 1 : count
  ), 0)

  const keywordScore = keywordMatches === 0 ? 0 : keywordMatches <= 2 ? 5 : 10
  const totalScore = skillsScore + experienceScore + projectScore + educationScore + keywordScore

  const suggestions = []
  if (skillsScore < 30) suggestions.push('Add more skills')
  if (experienceScore < 25) suggestions.push('Add more experience')
  if (projectScore < 20) suggestions.push('Add more projects')
  if (educationScore === 0) suggestions.push('Add education')
  if (keywordScore < 10) suggestions.push('Improve keywords')

  return {
    skillsScore,
    experienceScore,
    projectScore,
    educationScore,
    keywordScore,
    totalScore,
    suggestions,
  }
}

const Card = ({ title, value, note }) => (
  <div className="bg-slate-800 p-5 rounded-2xl w-full sm:w-72 shadow-lg">
    <div className="text-sm lg:text-base text-slate-400">{title}</div>
    <div className="mt-3 text-3xl font-bold text-white">{value}</div>
    {note && <div className="mt-2 text-sm lg:text-base text-slate-400">{note}</div>}
    {typeof value === 'number' && (
      <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
        <div style={{ width: `${Math.min(value, 100)}%` }} className="bg-primary-500 h-full rounded-full"></div>
      </div>
    )}
  </div>
)

export default function AnalyticsPanel({ data }){
  const {
    skillsScore,
    experienceScore,
    projectScore,
    educationScore,
    keywordScore,
    totalScore,
    suggestions,
  } = computeAts(data)

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-slate-800 p-5 shadow-lg">
        <h2 className="text-2xl font-bold text-white">ATS Score: {totalScore}/100</h2>
        <p className="mt-2 text-slate-300">A quick summary of how your resume matches ATS expectations.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card title="Skills" value={`${skillsScore}/30`} note="More skills improve matching." />
        <Card title="Experience" value={`${experienceScore}/25`} note="More roles increase your score." />
        <Card title="Projects" value={`${projectScore}/20`} note="Strong project count boosts ATS." />
        <Card title="Education" value={`${educationScore}/15`} note="Education adds credibility." />
        <Card title="Keywords" value={`${keywordScore}/10`} note="Relevant keywords help discovery." />
      </div>

      <div className="rounded-2xl bg-slate-800 p-5 shadow-lg">
        <h2 className="text-lg font-semibold text-white">Suggestions</h2>
        {suggestions.length > 0 ? (
          <ul className="mt-3 space-y-2 text-slate-300 list-disc list-inside">
            {suggestions.map(suggestion => (
              <li key={suggestion}>{suggestion}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-slate-300">Your resume looks great! Keep refining your details.</p>
        )}
      </div>
    </div>
  )
}
