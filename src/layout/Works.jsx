import React from 'react'
import { ExternalLink } from 'lucide-react'
import SectionTitle from './SectionTitle'
import AIDOC from '../assets/AIDoc.png'
import AROH from '../assets/AROH.png'
import Base from '../assets/Baseline.png'


export default function Works() {
  const works = [
    {

      title: 'AI Analyst',
      description: 'A web where you can analyze documents using AI',
      tags: ["python","langchain","streamlit"],
      image: AIDOC,
      link : 'https://github.com/Roshan-B87/AIDOC.git'
    },
    {
      title: 'A Ai chrome Extension',
      description: 'Smooth ,private and fast ai experience inside your browser',
      tags: ["python","langchain","streamlit"],
      image: AROH ,
      link :'https://github.com/Roshan-B87/AROH.git'
    },
    {
      title: 'Baseline Checker',
      description: 'a web extension to check baseline for your projects',
      tags: ['HTML','CSS','JavaScript'],
      image: Base ,
      link : 'https://github.com/Roshan-B87/baseline-extension.git'
    },
  ]

  return (
    <section id="works" className="py-24 px-12 border-t border-gray-800">
      <div className="max-w-5xl mx-auto">
        <SectionTitle>Featured Works</SectionTitle>
        <div className="grid grid-cols-3 gap-8">
          {works.map((work, idx) => (
            <div key={idx} className="group">
              <img src={work.image} alt={work.title} className="mb-4 rounded-lg h-48"  />
              <h3 className="text-xl font-semibold mb-3">{work.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{work.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {work.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 text-xs bg-gray-800 text-gray-300 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <a href={work.link} className="inline-flex items-center gap-2 text-lime-400 hover:text-lime-300 transition-colors text-sm font-medium">
                View Project <ExternalLink size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
