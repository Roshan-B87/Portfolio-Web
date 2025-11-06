import React from 'react'
import { Mail, Github, Linkedin,Twitter,Youtube } from 'lucide-react'
import SectionTitle from './SectionTitle'

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-12 border-t border-gray-800">
      <div className="max-w-4xl mx-auto">
        <SectionTitle>Let's Connect</SectionTitle>
        <p className="text-gray-400 text-lg mb-12">
          Have a project in mind? I'd love to hear from you. Get in touch and let's create something amazing together.
        </p>

        <div className="grid grid-cols-2 gap-8 mb-12">
          <a href="mailto:your.email@example.com" className="group p-8 bg-gray-950 rounded-lg border border-gray-800 hover:border-lime-400/50 transition-all duration-300">
            <Mail className="w-8 h-8 text-lime-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg mb-2">Email</h3>
            <p className="text-gray-400">rahul7890b51@gmail.com</p>
          </a>

          <div className="p-8 bg-gray-950 rounded-lg border border-gray-800 hover:border-lime-400/50 transition-all duration-300">
            <div className="flex gap-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-lime-400 transition-colors">
                <Github size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-lime-400 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-lime-400 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-lime-400 transition-colors">
                <Youtube size={24} />
              </a>
            </div>
            <h3 className="font-semibold text-lg mb-2">Social</h3>
            <p className="text-gray-400">Connect on social media</p>
          </div>
        </div>

        <div className="space-y-4 max-w-2xl">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-6 py-3 bg-gray-950 border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none text-white placeholder-gray-600 transition-colors"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-6 py-3 bg-gray-950 border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none text-white placeholder-gray-600 transition-colors"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full px-6 py-3 bg-gray-950 border border-gray-800 rounded-lg focus:border-lime-400 focus:outline-none text-white placeholder-gray-600 resize-none transition-colors"
          />
          <button className="w-full px-6 py-3 bg-lime-400 text-black font-semibold rounded-lg hover:bg-lime-500 transition-all duration-300">
            Send Message
          </button>
        </div>
      </div>
    </section>
  )
}
