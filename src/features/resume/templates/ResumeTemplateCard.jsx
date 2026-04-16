import React from 'react'

// reusable card used on the templates selection page
// props:
// - name: display name of the template
// - selected: boolean indicating current selection
// - onSelect: callback when user clicks "Select"
// - children: preview element
export default function ResumeTemplateCard({ name, selected, onSelect, children }) {
  return (
    <div
      className={
        "border rounded-lg overflow-hidden shadow hover:shadow-lg transition-transform transform " +
        "hover:scale-105 cursor-pointer " +
        (selected ? 'border-primary-500' : 'border-transparent')
      }
      onClick={onSelect}
    >
      <div className="p-4 bg-gray-50">
        <h4 className="font-semibold">{name}</h4>
      </div>
      <div className="bg-white p-4">
        {children}
      </div>
      <div className="p-4 bg-gray-50 text-right">
        <button
          onClick={e => { e.stopPropagation(); onSelect(); }}
          className="px-3 py-1 bg-primary-600 text-white rounded hover:bg-primary-700 text-sm"
        >
          Select
        </button>
      </div>
    </div>
  )
}
