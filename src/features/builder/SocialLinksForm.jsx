import React from 'react'

export default function SocialLinksForm({ data, setData }) {
  const socialLinks = data.socialLinks || []
  const inputClasses =
    'input-glass w-full px-4 py-3 text-white placeholder-slate-400 focus:outline-none bg-slate-900 border border-slate-700 rounded-2xl'
  const buttonClasses =
    'rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors'

  const handleUpdate = (index, field, value) => {
    const updated = socialLinks.map((link, i) =>
      i === index ? { ...link, [field]: value } : link
    )
    setData({ ...data, socialLinks: updated })
  }

  const handleRemove = index => {
    const updated = socialLinks.filter((_, i) => i !== index)
    setData({ ...data, socialLinks: updated })
  }

  const handleAdd = () => {
    if (data._socialKey && data._socialUrl) {
      setData({
        ...data,
        socialLinks: [...socialLinks, { name: data._socialKey, url: data._socialUrl }],
        _socialKey: '',
        _socialUrl: '',
      })
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Social Links</h2>
        <p className="text-sm lg:text-base text-slate-400">Add profile links for public sharing.</p>
      </div>

      {socialLinks.map((link, index) => (
        <div
          key={index}
          className="grid gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:grid-cols-[1fr_1fr_auto]"
        >
          <input
            type="text"
            className={inputClasses}
            value={link.name}
            onChange={e => handleUpdate(index, 'name', e.target.value)}
            placeholder="Platform name"
          />
          <input
            type="text"
            className={inputClasses}
            value={link.url}
            onChange={e => handleUpdate(index, 'url', e.target.value)}
            placeholder="Profile URL"
          />
          <button
            type="button"
            onClick={() => handleRemove(index)}
            className="rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-500 transition-colors"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="grid gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-4 sm:grid-cols-[1fr_1fr_auto]">
        <input
          type="text"
          className={inputClasses}
          placeholder="LinkedIn, GitHub, Twitter..."
          value={data._socialKey || ''}
          onChange={e => setData({ ...data, _socialKey: e.target.value })}
        />
        <input
          type="text"
          className={inputClasses}
          placeholder="Profile URL"
          value={data._socialUrl || ''}
          onChange={e => setData({ ...data, _socialUrl: e.target.value })}
        />
        <button type="button" onClick={handleAdd} className={buttonClasses}>
          Add
        </button>
      </div>
    </div>
  )
}
