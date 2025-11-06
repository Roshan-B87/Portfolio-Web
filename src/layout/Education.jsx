import React from 'react'
import { Award } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function Education() {
  const education = [
    {
      school: 'Naihati AnandSavroop High School',
      degree: 'Higher secondary Education',
      year: '2019-2021',
      details: 'Completed with a focus on science stream',
    },
    {
      school: 'Techno International Batanagar',
      degree: 'Bachelor of Technology in Computer Science',
      year: '2023-2027',
      details: 'learning software engineering and web development',
    },
  ]

  return (
    <section id="education" className="py-24 px-12 border-t border-gray-800">
      <div className="max-w-4xl mx-auto">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-8">
          {education.map((edu, idx) => (
            <div key={idx} className="pb-8 border-b border-gray-800 last:border-b-0">
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-lime-400 mt-1 shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-1">{edu.degree}</h3>
                  <p className="text-lime-400 text-sm font-medium mb-2">{edu.school}</p>
                  <p className="text-gray-500 text-sm mb-2">{edu.year}</p>
                  <p className="text-gray-400">{edu.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
