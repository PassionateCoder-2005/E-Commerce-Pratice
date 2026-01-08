import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {
  const nav = useNavigate()

  const go = () => {
    nav('/product')
  }

  return (
    <div className="h-screen bg-black text-white relative overflow-hidden flex flex-col justify-center items-center">

      {/* Background Glow */}
      <div className="absolute top-[-150px] left-[-150px] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Content */}
      <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-center select-none drop-shadow-lg">
        Home Page
      </h1>

      <p className="mt-6 text-center text-zinc-400 max-w-lg text-lg">
        Explore our premium products and experience next-level design and functionality.
      </p>

      <button
        onClick={go}
        className="
          mt-10 px-14 py-4 rounded-full
          bg-gradient-to-r from-blue-500 to-purple-600
          text-xl font-semibold
          shadow-lg shadow-blue-500/40
          transition-all duration-300
          hover:scale-105 hover:shadow-xl hover:shadow-purple-500/40
          active:scale-100
          focus:outline-none
        "
      >
        Explore
      </button>
      
    </div>
  )
}

export default HomePage

