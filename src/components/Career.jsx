import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import 'boxicons/css/boxicons.min.css';

const Career = () => {
  const experiences = [
    {
      role: "Frontend Developer",
      period: "2024 - Present",
      description: "Building interactive and intelligent digital experiences with advanced animations and AI-driven features.",
      skills: ["React", "TailwindCSS", "Web Design"," Spline","Gsap","Three.js"],
      icon: "bx-code-alt",
      color: "#e99b63"
    },
    {
      role: "AI & Machine Learning Learner",
      period: "2022 - 2024",
      description: "Dived into machine learning algorithms, data preprocessing, and model training.",
      skills: ["Machine Learning", "Pandas", "Scikit-Learn"],
      icon: "bx-palette",
      color: "#61DAFB"
    },
    {
      role: "Web Developer Intern",
      period: "2021 - 2022",
      description: "Collaborated with the design team to implement responsive UI components. Optimized legacy codebases for better mobile performance.",
      skills: ["HTML/CSS", "JavaScript", "Figma"],
      icon: "bx-rocket",
      color: "#68A063"
    }
  ];

  const containerRef = useRef(null);
  void motion; // ensure `motion` is considered used by lint

  // 1. Scroll-Synchronized Timeline Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const scaleLineY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // 2. Color transformation: Turns green once it fills up to 80% (the bottom segment)
  const lineColor = useTransform(scaleLineY, [0, 0.8, 1], ["#e99b63", "#e99b63", "#10b981"]);

  return (
    // Reduced py-20 to py-10 for tighter vertical spacing
    <section id="career" className=" bg-black text-white py-10 px-4 sm:px-8 relative overflow-hidden flex flex-col items-center">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-[#e99b63] opacity-[0.03] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center mb-12 relative z-10 text-center"
      >
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bx-briefcase text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">My Journey</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Career</span>
        </h2>
      </motion.div>

      {/* Timeline Container */}
      <div ref={containerRef} className="relative w-full max-w-5xl z-10">
        
        {/* 1. Base Vertical Line (The Track) - Grey */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-[#222] -translate-x-1/2 rounded-full"></div>
        
        {/* 2. Animated Walk-through Line (The Fill) - Dynamic Color */}
        <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-1 -translate-x-1/2 shadow-[0_0_20px_var(--line-glow)] rounded-full z-10 origin-top"
            style={{ 
              scaleY: scaleLineY,
              backgroundColor: lineColor,
              // Setting a CSS variable for the shadow to match the animated color
              backgroundImage: useTransform(lineColor, (c) => `linear-gradient(to bottom, #e99b63, ${c})`),
              boxShadow: useTransform(lineColor, (c) => `0 0 20px ${c}`)
            }}
        ></motion.div>

        {/* Experience Items */}
        {/* Reduced gap-12 md:gap-24 to gap-8 md:gap-16 for tighter card spacing */}
        <div className="flex flex-col gap-8 md:gap-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
              className={`relative flex items-center md:justify-between ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              
              {/* Timeline Dot (Now perfectly centered on the line) */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#e99b63] rounded-full -translate-x-1/2 border-2 border-black z-30 shadow-[0_0_15px_rgba(233,155,99,0.8)]">
                 <div className="absolute inset-0 rounded-full bg-[#e99b63] animate-ping opacity-40"></div>
                 {exp.period.includes("Present") && (
                   <div className="absolute -top-1 -left-1 w-6 h-6 bg-[#e99b63]/20 rounded-full animate-pulse"></div>
                 )}
              </div>

              {/* Empty Side (Desktop only) for spacing */}
              <div className="hidden md:block w-5/12"></div>

              {/* Content Card */}
              <motion.div 
                className="ml-20 md:ml-0 w-full md:w-5/12"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                 <div 
                   className="group relative bg-[#0d0d0d] border border-[#222] p-6 rounded-3xl transition-all duration-500 hover:border-[#e99b63]/50 hover:shadow-[0_20px_50px_rgba(233,155,99,0.1)] overflow-hidden"
                 >
                    {/* Background Glow Effect on Hover */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#e99b63]/0 via-[#e99b63]/5 to-[#e99b63]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl pointer-events-none"></div>

                    {/* Period Badge */}
                    <div className="absolute -top-4 right-6 bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded-full text-[10px] font-mono text-[#e99b63] z-10 group-hover:border-[#e99b63]/50 transition-colors">
                       {exp.period}
                       {exp.period.includes("Present") && (
                         <span className="ml-2 inline-block w-1.5 h-1.5 bg-[#e99b63] rounded-full animate-pulse"></span>
                       )}
                    </div>

                    {/* Icon & Role */}
                    <div className="flex items-center gap-4 mb-4 relative z-10">
                       <div className="p-3 rounded-2xl bg-[#1a1a1a] border border-[#333] group-hover:border-[#e99b63]/50 transition-all duration-300 group-hover:bg-[#e99b63]/5 shadow-inner">
                          <i className={`bx ${exp.icon} text-2xl group-hover:scale-110 transition-transform`} style={{ color: exp.color }}></i>
                       </div>
                       <div>
                          <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#e99b63] transition-colors duration-300">
                             {exp.role}
                          </h3>
                       </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 relative z-10">
                       {exp.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-5 border-t border-[#222] relative z-10">
                       {exp.skills.map((skill, i) => (
                          <span key={i} className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-lg bg-[#161616] text-gray-500 border border-[#222] group-hover:border-[#e99b63]/20 group-hover:text-[#e99b63] transition-all duration-300">
                             {skill}
                          </span>
                       ))}
                    </div>

                 </div>
              </motion.div>

            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Career;