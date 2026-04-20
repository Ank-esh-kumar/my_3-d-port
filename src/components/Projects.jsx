import React, { useState, useEffect } from 'react';
import { motion as Motion } from 'framer-motion';
import 'boxicons/css/boxicons.min.css';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Trigger skill bar animation whenever currentIndex changes
  useEffect(() => {
    const resetTimer = setTimeout(() => {
      setAnimateBars(false);
    }, 0);
    const animateTimer = setTimeout(() => {
      setAnimateBars(true);
    }, 400); // Wait for card to center before animating bars
    return () => {
      clearTimeout(resetTimer);
      clearTimeout(animateTimer);
    };
  }, [currentIndex]);

  const isMobile = windowWidth < 768;

  // 5 Detailed Projects with Skill Bars (Languages)
  const projects = [
    {
      title: "AI-Powered Analytics",
      description: "A comprehensive dashboard utilizing machine learning to predict market trends and visualize complex data sets in real-time.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: [
        { name: "React", icon: "bx bxl-react" },
        { name: "Python", icon: "bx bxl-python" },
        { name: "Tailwind", icon: "bx bxl-tailwind-css" }
      ],
      languages: [
        { name: "Python", percentage: 55, color: "#3572A5", icon: "bx bxl-python" },
        { name: "JavaScript", percentage: 30, color: "#f1e05a", icon: "bx bxl-javascript" },
        { name: "Jupyter", percentage: 15, color: "#DA5B0B", icon: "bx bxs-data" }
      ],
      links: { demo: "https://duralux-admin-dashboard.netlify.app/", code: "https://github.com/Ank-esh-kumar/turbo-enigma" }
    },
    {
      title: "sudoku Gaming webApp",
      description: "Challenge your mind with our engaging Sudoku game! Choose from easy, medium, and hard puzzles to test your skills. Enjoy a sleek design, intuitive controls, and interactive hints to guide you. Play…",
      image: "",
      tech: [
        { name: "Next.js", icon: "bx bxl-react" },
        { name: "PostgreSQL", icon: "bx bxl-postgresql" },
        { name: "Node.js", icon: "bx bxl-nodejs" }
      ],
      languages: [
        { name: "TypeScript", percentage: 65, color: "#3178c6", icon: "bx bxl-typescript" },
        { name: "Tailwind", percentage: 20, color: "#38bdf8", icon: "bx bxl-tailwind-css" },
        { name: "SQL", percentage: 15, color: "#f29111", icon: "bx bx-data" }
      ],
      links: { demo: "https://ank-esh-kumar.github.io/Sudoku-Game/", code: "https://github.com/Ank-esh-kumar/Sudoku-Game" }
    },
    {
      title: "Creative Portfolio",
      description: "A modern, high-performance scrollytelling portfolio website featuring WebGL 3D elements, smooth framer-motion animations.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: [
        { name: "React", icon: "bx bxl-react" },
        { name: "Three.js", icon: "bx bx-cube-alt" },
        { name: "Framer", icon: "bx bx-layer" }
      ],
      languages: [
        { name: "JavaScript", percentage: 60, color: "#f1e05a", icon: "bx bxl-javascript" },
        { name: "CSS", percentage: 30, color: "#563d7c", icon: "bx bxl-css3" },
        { name: "GLSL", percentage: 10, color: "#438eff", icon: "bx bx-code-alt" }
      ],
      links: { demo: "https://my-3-d-port-seven.vercel.app/", code: "https://github.com/Ank-esh-kumar/my_3-d-port" }
    },
    {
      title: "Web3 NFT Marketplace",
      description: "A decentralized marketplace for minting, buying, and seamlessly trading non-fungible tokens on the Ethereum network.",
      image: "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: [
        { name: "Solidity", icon: "bx bxl-dev-to" },
        { name: "Next.js", icon: "bx bxl-react" },
        { name: "Ethereum", icon: "bx bx-bitcoin" }
      ],
      languages: [
        { name: "TypeScript", percentage: 50, color: "#3178c6", icon: "bx bxl-typescript" },
        { name: "Solidity", percentage: 40, color: "#363636", icon: "bx bx-lock-alt" },
        { name: "Ethers.js", percentage: 10, color: "#8a2be2", icon: "bx bxl-javascript" }
      ],
      links: { demo: "#", code: "#" }
    },
    {
      title: "Global Crypto Tracker",
      description: "Responsive web application monitoring worldwide cryptocurrency prices in real-time, with highly interactive historical charts.",
      image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: [
        { name: "Vue.js", icon: "bx bxl-vuejs" },
        { name: "Firebase", icon: "bx bxl-firebase" },
        { name: "Chart.js", icon: "bx bx-bar-chart" }
      ],
      languages: [
        { name: "Vue", percentage: 70, color: "#41b883", icon: "bx bxl-vuejs" },
        { name: "JavaScript", percentage: 20, color: "#f1e05a", icon: "bx bxl-javascript" },
        { name: "HTML/CSS", percentage: 10, color: "#e34c26", icon: "bx bxl-html5" }
      ],
      links: { demo: "#", code: "#" }
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  return (
    <Motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen bg-black text-white py-12 md:py-16 px-4 sm:px-8 relative overflow-hidden flex flex-col justify-center"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e99b63] opacity-5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#656565] opacity-5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none mix-blend-screen"></div>

      {/* Section Header */}
      <div className="flex flex-col items-center mb-8 relative z-10 w-full text-center">
        <span className="text-[#e99b63] font-medium tracking-widest text-sm uppercase mb-2 animate-pulse">My Work</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Projects</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#656565] to-[#e99b63] rounded-full"></div>
      </div>

      {/* 3D Carousel Container */}
      <div className="relative w-full max-w-[1400px] mx-auto h-[480px] md:h-[500px] lg:h-[520px] flex items-center justify-center [perspective:1400px] z-20 mt-4">

        {projects.map((project, index) => {
          const offset = index - currentIndex;
          const total = projects.length;
          let relativeIndex = offset;

          if (relativeIndex > Math.floor(total / 2)) {
            relativeIndex -= total;
          } else if (relativeIndex < -Math.floor(total / 2)) {
            relativeIndex += total;
          }

          const isCenter = relativeIndex === 0;

          const baseTranslateX = isMobile ? 120 : 250;
          const translateZOffset = isMobile ? 100 : 200;

          return (
            <Motion.div
              key={index}
              className={`absolute w-[85vw] sm:w-[320px] md:w-[400px] lg:w-[460px] bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#333] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] will-change-transform ${isCenter ? 'hover:border-[#e99b63] pointer-events-auto cursor-grab active:cursor-grabbing hover:shadow-[0_0_30px_rgba(233,155,99,0.15)]' : 'pointer-events-auto cursor-pointer brightness-50 hover:brightness-75'}`}
              initial={false}
              animate={{
                x: relativeIndex * baseTranslateX,
                scale: isCenter ? 1 : 0.85,
                rotateY: relativeIndex * -25,
                z: -Math.abs(relativeIndex) * translateZOffset,
                opacity: isCenter ? 1 : 0.5,
              }}
              style={{
                zIndex: 50 - Math.abs(relativeIndex),
                transitionProperty: "filter, box-shadow, border-color",
                transitionDuration: "0.4s",
              }}
              transition={{ type: "spring", stiffness: 280, damping: 25, mass: 1 }}
              onClick={() => {
                if (!isCenter) setCurrentIndex(index);
              }}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              dragSnapToOrigin={true}
              onDragEnd={(e, { offset }) => {
                const swipe = offset.x;
                if (swipe < -80) {
                  handleNext();
                } else if (swipe > 80) {
                  handlePrev();
                }
              }}
            >
              {/* Image Header */}
              <div className="relative h-32 md:h-40 overflow-hidden border-b border-[#222]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-black/40 to-transparent"></div>
              </div>

              {/* Body Content */}
              <div className="p-4 md:p-6 flex flex-col gap-2 md:gap-3 relative">
                <div>
                  <h3 className={`font-bold text-white mb-1 md:mb-2 leading-tight transition-colors duration-300 ${isCenter ? 'text-xl lg:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#e99b63] to-white' : 'text-lg'}`}>
                    {project.title}
                  </h3>
                  <p className={`text-gray-400 text-xs md:text-sm leading-relaxed transition-all duration-300 ${isCenter ? 'line-clamp-none' : 'line-clamp-2'}`}>
                    {project.description}
                  </p>
                </div>

                {/* Tech and Skills Grid - Flex row for efficient space */}
                <div className="flex flex-col md:flex-row justify-between gap-4 mt-2">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 md:w-1/2 content-start">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1.5 text-[10px] md:text-xs bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 rounded-lg flex items-center gap-1.5 shadow-sm">
                        <i className={`${tech.icon} text-base text-[#e99b63]`}></i>
                        <span className="font-medium tracking-wide">{tech.name}</span>
                      </span>
                    ))}
                  </div>

                  {/* Code Distribution / Skill Bars */}
                  <div className={`flex items-end gap-3 md:gap-4 px-2 transition-all duration-500 overflow-hidden ${isCenter ? 'opacity-100 max-h-24 md:max-h-28' : 'opacity-0 max-h-0 md:max-h-28'}`}>
                    {project.languages.map((lang, i) => (
                      <div key={i} className="flex flex-col items-center gap-1.5 md:gap-2">
                        {/* Vertical Bar */}
                        <div className="relative w-2.5 md:w-3 h-14 md:h-16 bg-[#222] rounded-full flex items-end overflow-hidden">
                          <div
                            className="w-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              height: isCenter && animateBars ? `${lang.percentage}%` : '0%',
                              backgroundColor: lang.color
                            }}
                          ></div>
                        </div>
                        {/* Icon & Percentage */}
                        <div className="text-center">
                          <i className={`${lang.icon} text-lg md:text-xl text-gray-400`} style={{ color: isCenter && animateBars ? lang.color : '' }}></i>
                          <div className="text-[9px] md:text-[10px] text-gray-500 font-medium tracking-wider">
                            {lang.percentage}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Links (Demo & Code) */}
                <div className={`flex gap-3 mt-3 md:mt-4 transition-all duration-500 transform ${isCenter ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none absolute bottom-0 left-0 w-full px-4 md:px-6'}`}>
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2 md:py-2.5 bg-gradient-to-r from-[#e99b63] to-[#ffb17a] text-black font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_4px_15px_rgba(233,155,99,0.3)] hover:shadow-[0_6px_25px_rgba(233,155,99,0.5)] flex justify-center items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className='bx bx-link-external text-base'></i> <span className="text-xs md:text-sm">Demo</span>
                  </a>
                  <a
                    href={project.links.code}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center py-2 md:py-2.5 bg-[#181818] border border-[#444] text-white font-bold rounded-xl hover:bg-[#222] hover:border-[#666] hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center gap-2 shadow-lg"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className='bx bxl-github text-base'></i> <span className="text-xs md:text-sm">Code</span>
                  </a>
                </div>
              </div>
            </Motion.div>
          );
        })}
      </div>

      {/* Modern Navigation Controls Bottom */}
      <div className="flex flex-col items-center gap-6 mt-8 md:mt-12 relative z-20">

        <div className="flex items-center gap-8">
          <button
            onClick={handlePrev}
            className="w-12 h-12 md:w-14 md:h-14 flex flex-col justify-center items-center rounded-full bg-[#161616] border border-[#333] text-gray-400 hover:text-[#e99b63] hover:border-[#e99b63] hover:shadow-[0_0_20px_rgba(233,155,99,0.3)] transition-all group focus:outline-none"
            aria-label="Previous Project"
          >
            <i className='bx bx-chevron-left text-3xl md:text-4xl group-hover:-translate-x-1.5 transition-transform'></i>
          </button>

          {/* Stylized Pagination Dots */}
          <div className="flex gap-3">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-500 rounded-full bg-[#e99b63] ${currentIndex === idx ? 'w-10 h-2.5 shadow-[0_0_10px_rgba(233,155,99,0.8)]' : 'w-2.5 h-2.5 bg-gray-600 hover:bg-gray-400'}`}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 md:w-14 md:h-14 flex flex-col justify-center items-center rounded-full bg-[#161616] border border-[#333] text-gray-400 hover:text-[#e99b63] hover:border-[#e99b63] hover:shadow-[0_0_20px_rgba(233,155,99,0.3)] transition-all group focus:outline-none"
            aria-label="Next Project"
          >
            <i className='bx bx-chevron-right text-3xl md:text-4xl group-hover:translate-x-1.5 transition-transform'></i>
          </button>
        </div>

        {/* More Projects Button */}
        <a 
          href="https://github.com/Ank-esh-kumar?tab=repositories" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 md:mt-10 flex items-center gap-3 px-8 py-3.5 bg-transparent border border-[#333] rounded-full text-gray-300 font-semibold tracking-wider transition-all duration-300 hover:bg-[#e99b63] hover:text-black hover:border-[#e99b63] hover:shadow-[0_0_20px_rgba(233,155,99,0.4)] group z-20"
        >
          <span className="text-sm uppercase tracking-widest">More Projects</span>
          <i className='bx bxl-github text-2xl group-hover:scale-110 transition-transform duration-300'></i>
        </a>
      </div>

    </Motion.section>
  );
};

export default Projects;