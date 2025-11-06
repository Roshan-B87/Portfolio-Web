import React from 'react'

export default function Button({ href, children, variant = 'primary' }) {
  const baseClass = 'px-8 py-3 font-semibold rounded-lg transition-all duration-300'
  const variants = {
    primary: `${baseClass} bg-lime-400 text-black hover:bg-lime-500`,
    secondary: `${baseClass} border border-gray-600 text-white hover:border-lime-400 hover:text-lime-400`,
  }

  return (
    <a href={href} className={variants[variant]}>
      {children}
    </a>
  )
}
