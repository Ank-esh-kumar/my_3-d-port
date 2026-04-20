import React from 'react';
import 'boxicons/css/boxicons.min.css';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main id="hero" className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-10 lg:gap-0 min-h-[90vh] px-4 sm:px-8 lg:px-20 overflow-hidden bg-black text-white">

      {/* 1. Text Content Section */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left z-10 pt-10 lg:pt-0">
        
        {/* Introduction Tag */}
        <div className='relative w-max p-[1px] bg-gradient-to-r from-[#656565] to-[#e99b63] shadow-[0_0_15px_rgba(255,255,255,0.4)] rounded-full mb-6'>
          <div className='bg-black rounded-full px-4 py-1 flex items-center gap-2'>
            <i className='bx bx-diamond text-[#e99b63]'></i>
            <span className="text-sm font-medium tracking-wider text-gray-200">INTRODUCTION</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide leading-tight mb-6">
          Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">Ankesh Kumar Singh</span>
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg tracking-wide text-gray-400 max-w-lg mb-8">
        CSE student specializing in AI & ML, blending data-driven thinking with sleek web development. I build smart, responsive digital experiences.
        </p>

        {/* CTA Buttons - Linked to sections */}
        <div className='flex flex-wrap justify-center lg:justify-start gap-4'>
          {/* Documentation Link (Google Drive) */}
          <a 
            className='group flex items-center gap-2 border border-[#2a2a2a] py-3 px-6 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] hover:border-gray-500' 
            href="https://drive.google.com/file/d/18qpCJxlsE67AsBBcEA3PG6w0sBrOT4W6/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Documentation 
            <i className='bx bx-link-external group-hover:translate-x-1 transition-transform'></i>
          </a>
          
          {/* Projects Link (Scrolls to #projects) */}
          <a 
            className='group flex items-center gap-2 py-3 px-8 rounded-full text-sm sm:text-base font-semibold tracking-wider transition-all duration-300 bg-gray-200 text-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
            href="#projects"
          >
            Projects 
            <i className='bx bx-link-external group-hover:translate-x-1 transition-transform'></i>
          </a>
        </div>
      </div>

      {/* 2. Visual Section (Restored 3D Element) */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-[80vh] flex items-center justify-center relative mt-0">
         <Spline className="w-full h-full" scene="https://prod.spline.design/NafviITIf4uW5igl/scene.splinecode" />
      </div>

    </main>
  )
}

export default Hero;