import React from 'react'
import { Code } from 'lucide-react'
import Card from './Card'
import SectionTitle from './SectionTitle'

export default function Skills() {
  const skills = [
    { category: 'Frontend', items: ['React', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'] },
    { category: 'Backend', items: ['Node.js', 'Python', 'SQL', 'REST APIs'] },
    { category: 'Tools', items: ['Git', 'VS Code', 'Figma', 'Firebase'] },
  ]

  return (
    <section id="skills" className="py-24 px-12 border-t border-gray-800">
      <div className="max-w-5xl mx-auto">
        <SectionTitle>Skills</SectionTitle>
        <div className="grid grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <Card key={idx}>
              <div className="flex items-center gap-3 mb-6">
                <Code className="w-6 h-6 text-lime-400" />
                <h3 className="text-xl font-semibold">{skill.category}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-800 text-gray-300 rounded text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
