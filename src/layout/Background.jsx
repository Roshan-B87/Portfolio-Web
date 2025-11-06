import React from 'react'

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute top-0 right-0 w-screen h-screen opacity-5">
        <div className="absolute top-20 right-32 w-96 h-96 bg-lime-400 rounded-full blur-3xl" />
        <div className="absolute top-96 right-96 w-80 h-80 bg-green-500 rounded-full blur-3xl" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-32 right-64 w-96 h-96 bg-yellow-400 rounded-full blur-3xl" style={{ animationDelay: '4s' }} />
      </div>
    </div>
  )
}

export default Background