import React, { useState, useEffect, useRef } from 'react';
import 'boxicons/css/boxicons.min.css';

const Career = () => {
  const experiences = [
    {
      role: "Senior Full Stack Developer",
      company: "TechFlow Solutions",
      period: "2024 - Present",
      description: "Leading a team of 5 developers to build scalable SaaS platforms. Spearheaded the migration to Next.js, resulting in a 40% performance boost.",
      skills: ["Next.js", "TypeScript", "AWS"],
      icon: "bx-code-alt",
      color: "#e99b63"
    },
    {
      role: "Frontend Engineer",
      company: "Creative Pulse Agency",
      period: "2022 - 2024",
      description: "Developed award-winning interactive websites for global brands. Specialized in 3D animations using Three.js and complex GSAP transitions.",
      skills: ["React", "Three.js", "GSAP"],
      icon: "bx-palette",
      color: "#61DAFB"
    },
    {
      role: "Web Developer Intern",
      company: "StartUp Inc.",
      period: "2021 - 2022",
      description: "Collaborated with the design team to implement responsive UI components. Optimized legacy codebases for better mobile performance.",
      skills: ["HTML/CSS", "JavaScript", "Figma"],
      icon: "bx-rocket",
      color: "#68A063"
    }
  ];

  const containerRef = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate start point: Line starts filling when the section enters the middle of the viewport
      const startOffset = windowHeight * 0.5; 
      
      // Distance from the top of the viewport to the top of the container
      const relativeTop = rect.top;
      
      // Calculate growth: As element moves up (relativeTop decreases), height increases
      let height = startOffset - relativeTop;
      
      // Clamp values to stay within the container bounds
      if (height < 0) height = 0;
      if (height > rect.height) height = rect.height;
      
      setLineHeight(height);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // Reduced py-20 to py-10 for tighter vertical spacing
    <section id="career" className=" bg-black text-white py-10 px-4 sm:px-8 relative overflow-hidden flex flex-col items-center">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#e99b63] opacity-[0.03] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      {/* Header */}
      {/* Reduced mb-20 to mb-12 to bring timeline closer to title */}
      <div className="flex flex-col items-center mb-12 relative z-10 text-center">
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bx-briefcase text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">My Journey</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Career</span>
        </h2>
      </div>

      {/* Timeline Container */}
      <div ref={containerRef} className="relative w-full max-w-5xl z-10">
        
        {/* 1. Base Vertical Line (The Track) - Grey */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[#333] md:-translate-x-1/2 rounded-full"></div>
        
        {/* 2. Animated Walk-through Line (The Fill) - Glowing Orange */}
        <div 
            className="absolute left-8 md:left-1/2 top-0 w-1 bg-gradient-to-b from-[#e99b63] to-[#ffbe76] md:-translate-x-1/2 shadow-[0_0_15px_#e99b63] rounded-full z-0"
            style={{ height: `${lineHeight}px`, transition: 'height 0.1s linear' }}
        ></div>

        {/* Experience Items */}
        {/* Reduced gap-12 md:gap-24 to gap-8 md:gap-16 for tighter card spacing */}
        <div className="flex flex-col gap-8 md:gap-16">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className={`relative flex items-center md:justify-between ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#e99b63] rounded-full -translate-x-[9px] md:-translate-x-1/2 border-4 border-black z-20 shadow-[0_0_15px_rgba(233,155,99,0.6)]">
                 <div className="absolute inset-0 rounded-full bg-[#e99b63] animate-ping opacity-75"></div>
              </div>

              {/* Empty Side (Desktop only) for spacing */}
              <div className="hidden md:block w-5/12"></div>

              {/* Content Card */}
              <div className="ml-20 md:ml-0 w-full md:w-5/12">
                 <div 
                   className="group relative bg-[#111] border border-[#222] p-6 rounded-2xl transition-all duration-300 hover:border-[#e99b63]/30 hover:shadow-[0_0_30px_rgba(233,155,99,0.1)] hover:-translate-y-1"
                 >
                    {/* Period Badge */}
                    <div className="absolute -top-4 right-6 bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded-full text-xs font-mono text-[#e99b63]">
                       {exp.period}
                    </div>

                    {/* Icon & Role */}
                    <div className="flex items-center gap-4 mb-4">
                       <div className="p-3 rounded-xl bg-[#1a1a1a] border border-[#333] group-hover:border-[#e99b63]/50 transition-colors">
                          <i className={`bx ${exp.icon} text-2xl`} style={{ color: exp.color }}></i>
                       </div>
                       <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-[#e99b63] transition-colors">
                             {exp.role}
                          </h3>
                          <p className="text-sm text-gray-400">{exp.company}</p>
                       </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                       {exp.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[#222]">
                       {exp.skills.map((skill, i) => (
                          <span key={i} className="text-xs font-medium px-2 py-1 rounded-md bg-[#222] text-gray-300 group-hover:bg-[#e99b63]/10 group-hover:text-[#e99b63] transition-colors">
                             {skill}
                          </span>
                       ))}
                    </div>

                 </div>
              </div>

            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Career;