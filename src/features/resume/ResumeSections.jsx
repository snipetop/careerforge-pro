import React from 'react'

export default function ResumeSections({ data }) {
  const skills = data.skills || []
  const education = data.education || []
  const experience = data.experience || []
  const projects = data.projects || []
  const links = data.socialLinks || []

  return (
    <>
      {skills.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Skills</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {skills.map((s, i) => (
              <span key={i} className="px-2 py-1 bg-slate-100 text-xs rounded">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Education</h3>
          <ul className="list-none mt-2 text-sm space-y-1">
            {education.map((e, i) => (
              <li key={i}>
                <div className="font-semibold">{e.school}</div>
                <div className="text-xs text-slate-600">
                  {e.degree} {e.year && `(${e.year})`}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {experience.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Experience</h3>
          <ul className="list-none mt-2 text-sm space-y-2">
            {experience.map((exp, i) => (
              <li key={i}>
                <div className="font-semibold">
                  {exp.company} - {exp.role}
                </div>
                <div className="text-xs text-slate-600">{exp.duration}</div>
                {exp.description && (
                  <div className="text-xs text-slate-700 mt-1">{exp.description}</div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {projects.length > 0 && (
        <section className="mb-4">
          <h3 className="font-semibold">Projects</h3>
          <ul className="list-disc list-inside mt-2 text-sm space-y-1">
            {projects.map((pr, i) => (
              <li key={i}>
                <span className="font-semibold">{pr.name}</span>{' '}
                {pr.description && (
                  <span className="text-slate-600">- {pr.description}</span>
                )}
                {pr.link && (
                  <a
                    href={pr.link}
                    target="_blank"
                    rel="noopener"
                    className="text-primary-600 ml-1"
                  >
                    [link]
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {links.length > 0 && (
        <section className="mt-4">
          <h3 className="font-semibold">Contact</h3>
          <div className="flex flex-wrap gap-3 mt-2 text-sm">
            {links.map((s, i) => (
              <a
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener"
                className="text-primary-600 capitalize"
              >
                {s.name}
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
