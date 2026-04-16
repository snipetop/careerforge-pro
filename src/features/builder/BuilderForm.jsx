import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import EducationForm from './EducationForm'
import ExperienceForm from './ExperienceForm'
import ProjectsForm from './ProjectsForm'
import SocialLinksForm from './SocialLinksForm'
import ThemeSelector from './ThemeSelector'
import AnalyticsPanel from './AnalyticsPanel'

// generic builder panel that switches between sections
export default function BuilderForm({
  activeSection,
  data,
  setData,
  onExport,
  onImport,
  isExporting = false,
}) {
  const [skillInput, setSkillInput] = useState('')

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {activeSection === 'Personal Info' && (
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <h2 className="text-2xl font-bold text-white">Personal Information</h2>
            <p className="text-slate-400">Update your name, title, username, and about text.</p>
          </div>
          <Input
            label="Name"
            value={data.personal.name}
            onChange={e => setData({ ...data, personal: { ...data.personal, name: e.target.value } })}
          />
          <Input
            label="Username (for shareable link)"
            value={data.personal.username}
            onChange={e => setData({ ...data, personal: { ...data.personal, username: e.target.value } })}
            placeholder="e.g. janedoe"
          />
          <Input
            label="Title"
            value={data.personal.title}
            onChange={e => setData({ ...data, personal: { ...data.personal, title: e.target.value } })}
          />
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">About</label>
            <textarea
              value={data.personal.about}
              onChange={e => setData({ ...data, personal: { ...data.personal, about: e.target.value } })}
              className="input-glass w-full px-4 py-3 text-white placeholder-slate-400 focus:outline-none resize-none"
              rows={4}
            />
          </div>
        </motion.div>
      )}

      {activeSection === 'Skills' && (
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <h2 className="text-2xl font-bold text-white">Skills</h2>
            <p className="text-slate-400">Add skill tags to show what you do best.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              placeholder="New skill"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
            />
            <Button
              onClick={() => {
                if (skillInput) {
                  setData({ ...data, skills: [...(data.skills || []), skillInput] })
                  setSkillInput('')
                }
              }}
            >
              Add Skill
            </Button>
          </div>
          <motion.ul
            className="space-y-3"
            layout
          >
            <AnimatePresence>
              {(data.skills || []).map((s, i) => (
                <motion.li
                  key={s}
                  className="flex items-center justify-between glass px-4 py-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-white">{s}</span>
                  <button
                    onClick={() => {
                      const arr = [...(data.skills || [])]
                      arr.splice(i, 1)
                      setData({ ...data, skills: arr })
                    }}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    Remove
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </motion.div>
      )}

      {activeSection === 'Education' && (
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <h2 className="text-2xl font-bold text-white">Education</h2>
            <p className="text-slate-400">Manage your education history and degrees.</p>
          </div>
          <EducationForm data={data} setData={setData} />
        </motion.div>
      )}

      {activeSection === 'Experience' && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white">Experience</h2>
            <p className="text-sm lg:text-base text-slate-400">Add past roles and responsibilities.</p>
          </div>
          <ExperienceForm data={data} setData={setData} />
        </div>
      )}

      {activeSection === 'Projects' && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-white">Projects</h2>
            <p className="text-sm lg:text-base text-slate-400">Showcase your strongest work.</p>
          </div>
          <ProjectsForm data={data} setData={setData} onImport={onImport} />
        </div>
      )}

      {activeSection === 'Social Links' ? (
        <SocialLinksForm data={data} setData={setData} />
      ) : null}

      {activeSection === 'Theme' && <ThemeSelector />}

      {activeSection === 'Analytics' && <AnalyticsPanel data={data} />}

      {(activeSection === 'Personal Info' || activeSection === 'Projects') && (
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button onClick={onExport} disabled={isExporting}>
            {isExporting ? (
              <div className="flex items-center gap-2">
                <div className="spinner"></div>
                Generating PDF...
              </div>
            ) : (
              'Download PDF'
            )}
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}
