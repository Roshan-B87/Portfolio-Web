import React from 'react'
import { ChevronDown } from 'lucide-react'
import Button from './Button'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-12">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-7xl font-bold mb-6 leading-tight text-white">
          Creative Developer
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Building beautiful and functional web experiences with modern technologies
        </p>
        <div className="flex gap-6 justify-center mb-16">
          <Button href="#works" variant="primary">View Works</Button>
          <Button href="#contact" variant="secondary">Get in Touch</Button>
        </div>
        <div className="animate-bounce">
          <ChevronDown size={28} className="mx-auto text-gray-500" />
        </div>
      </div>
    </section>
  )
}
