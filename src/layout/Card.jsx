import React from 'react'

export default function Card({ children, className = '' }) {
  return (
    <div className={`p-8 bg-gray-950 rounded-lg border border-gray-800 hover:border-gray-700 transition-all duration-300 ${className}`}>
      {children}
    </div>
  )
}
