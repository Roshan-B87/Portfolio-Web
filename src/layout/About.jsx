import React from 'react'
import SectionTitle from './SectionTitle'
import person from '../assets/person.jpg'

export default function About() {
  return (
    <section id="about" className="py-24 px-12 border-t border-gray-800">
      <div className="max-w-5xl mx-auto">
        <SectionTitle>About</SectionTitle>
        <div className="grid grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I'm a full-stack developer with a passion for clean code and beautiful design. With 3+ years of experience, I've built products for startups and established companies.
            </p>
            <p>
              I specialize in creating scalable web applications using modern technologies. I'm constantly learning and exploring new tools to improve my craft.
            </p>
            <div className="flex gap-8 pt-6">
              <div>
                <div className="text-4xl font-bold text-lime-400">20+</div>
                <p className="text-gray-500">Projects Completed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-lime-400">1+</div>
                <p className="text-gray-500">Years Experience</p>
              </div>
            </div>
          </div>
         <img src={person} alt="About Me" className="rounded-lg border border-gray-800 h-80" />
        </div>
      </div>
    </section>
  )
}
