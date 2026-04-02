import React, { useState, useEffect } from 'react';
import profilePic from '../assets/prof.JPG';

const ProfilePic = () => {
  // State for the rotating text animation
  const [index, setIndex] = useState(0);

  // Exact text, icons, and colors from the video effect
  const words = [
    { text: "Concepts", icon: "bx-bulb", color: "text-yellow-400", bg: "bg-yellow-400/10" },
    { text: "Designs", icon: "bx-palette", color: "text-purple-400", bg: "bg-purple-400/10" },
    { text: "Code", icon: "bx-code-alt", color: "text-cyan-400", bg: "bg-cyan-400/10" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 3000); // Change word every 3 seconds

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    // Layout: Centered on ALL screens
    // Main container centers the Image and Text block relative to the page
    <div className="flex flex-col md:flex-row items-center justify-center mt-20 gap-10 w-full text-white">

      {/* 1. Profile Picture Section */}
      <div className="relative group cursor-pointer animate-float">

        {/* Rotating Conic Gradient Border */}
        <div
          className="absolute -inset-1 rounded-full opacity-100 transition duration-1000 group-hover:duration-200 shadow-[0_0_20px_rgba(233,155,99,0.3)]"
          style={{
            background: 'conic-gradient(from 0deg, #656565, #e99b63, #656565)',
            animation: 'spin 4s linear infinite'
          }}
        ></div>

        {/* Image Container */}
        <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden z-10 bg-yellow-400">
          <img
            src={profilePic}
            alt="Profile Avatar"
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 contrast-125 brightness-90"
          />
          {/* Inner Vignette Edge Shadow */}
          <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.9)] rounded-full pointer-events-none z-30"></div>
        </div>
      </div>

      {/* 2. Rotating Text Section (Matching Video Text) */}
      {/* CHANGED: items-start ensures text is ALWAYS left-aligned, even on mobile */}
      <div className="flex flex-col items-start font-bold text-3xl md:text-5xl leading-tight">

        {/* Line 1: Shaping [Rotating Word] */}
        <div className="flex items-center gap-3 mb-2">
          <span>Shaping</span>

          {/* Rotating Window */}
          {/* Increased width to accommodate larger text */}
          <div className="relative h-[1.2em] w-60 md:w-72 overflow-hidden">
            {words.map((item, i) => (
              <div
                key={i}
                className={`absolute top-0 left-0 w-full h-full flex items-center gap-3 transition-all duration-700 ease-in-out ${item.color}`}
                style={{
                  transform: `translateY(${(i - index) * 100}%)`,
                  opacity: i === index ? 1 : 0
                }}
              >
                {/* Icon Badge */}
                <div className={`p-1.5 md:p-2 rounded-lg ${item.bg} backdrop-blur-md border border-white/5 flex items-center justify-center`}>
                  <i className={`bx ${item.icon} text-2xl md:text-4xl`}></i>
                </div>

                {/* Text */}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Line 2: into Real Projects */}
        <span className="block mb-2">into Real Projects</span>

        {/* Line 3: that Deliver Results */}
        <span className="block text-gray-400 text-2xl md:text-4xl font-medium">
          that Deliver Results
        </span>

      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ProfilePic;