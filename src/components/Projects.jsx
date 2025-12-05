import React, { useState, useEffect, useRef } from 'react';
import 'boxicons/css/boxicons.min.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [animateBars, setAnimateBars] = useState(false);
  
  // State to track which projects have been scrolled into view
  const [visibleProjects, setVisibleProjects] = useState([]); 
  const projectRefs = useRef([]); // Refs for the image containers

  // Modal Animation Trigger
  useEffect(() => {
    if (selectedProject) {
      const timer = setTimeout(() => {
        setAnimateBars(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setAnimateBars(false);
    }
  }, [selectedProject]);

  // Scroll Observer for Slide-in Effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            // Add index to visible list if not already there
            setVisibleProjects((prev) => (prev.includes(index) ? prev : [...prev, index]));
          }
        });
      },
      { 
        threshold: 0.1, 
        rootMargin: "0px 0px -45% 0px" // Triggers when the element is 45% up from the bottom of the screen
      }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Helper to generate the correct slide direction classes
  const getSlideDirectionClass = (index) => {
    // 1. Mobile Logic: Alternate Left/Right based on Even/Odd index
    const mobileClass = index % 2 === 0 ? '-translate-x-24' : 'translate-x-24';
    
    // 2. Desktop Logic: Large (0) -> Left, Small (>0) -> Right
    // Tailwind's 'lg:' prefix will override the mobile class on large screens
    const desktopClass = index === 0 ? 'lg:-translate-x-24' : 'lg:translate-x-24';

    return `${mobileClass} ${desktopClass}`;
  };

  // Mock Data
  const projects = [
    {
      title: "AI-Powered Analytics Dashboard",
      description: "A comprehensive dashboard utilizing machine learning to predict market trends and visualize complex data sets in real-time. Built with a focus on speed and accuracy.",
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
      links: { demo: "#", code: "#" }
    },
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with secure payment integration, user authentication, and an intuitive admin panel for managing inventory.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tech: [
        { name: "Node.js", icon: "bx bxl-nodejs" },
        { name: "MongoDB", icon: "bx bxl-mongodb" },
        { name: "Redux", icon: "bx bxl-redux" }
      ],
      languages: [
        { name: "JavaScript", percentage: 85, color: "#f1e05a", icon: "bx bxl-javascript" },
        { name: "HTML", percentage: 10, color: "#e34c26", icon: "bx bxl-html5" },
        { name: "CSS", percentage: 5, color: "#563d7c", icon: "bx bxl-css3" }
      ],
      links: { demo: "#", code: "#" }
    },
    {
      title: "Portfolio Website",
      description: "A modern, high-performance portfolio website featuring 3D elements and smooth animations to showcase creative work and technical skills.",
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
      links: { demo: "#", code: "#" }
    }
  ];

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="min-h-screen bg-black text-white py-20 px-4 sm:px-8 lg:px-20 relative overflow-hidden">
      
      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        <span className="text-[#e99b63] font-medium tracking-widest text-sm uppercase mb-2 animate-pulse">My Work</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Projects</span></h2>
        <div className="w-24 h-1 bg-gradient-to-r from-[#656565] to-[#e99b63] rounded-full"></div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 relative z-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div 
            key={index} 
            onClick={() => setSelectedProject(project)}
            className={`group cursor-pointer flex flex-col ${
              index === 0 
                ? 'lg:col-span-3 lg:row-span-2' 
                : 'lg:col-span-2'
            }`}
          >
            {/* Card Image Container with Slide Animation 
                - Using Intersection Observer to toggle 'visibleProjects' state
            */}
            <div 
               ref={(el) => (projectRefs.current[index] = el)}
               data-index={index}
               className={`relative overflow-hidden rounded-3xl shadow-lg will-change-transform ${index === 0 ? 'h-64 lg:h-80' : 'h-48'} 
               transition-all duration-1000 ease-out 
               ${visibleProjects.includes(index) 
                  ? 'opacity-100 translate-x-0' 
                  : `opacity-0 ${getSlideDirectionClass(index)}` // Dynamic direction based on index/screen
               }`}
            >
               <img 
                 src={project.image} 
                 alt={project.title} 
                 loading="lazy"
                 className="w-full h-full object-cover transition-transform duration-700 ease-out"
               />
               {/* Hover Overlay */}
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                  <span className="text-white text-sm font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Click to view
                  </span>
               </div>
            </div>

            {/* Content Below Card */}
            <div className="mt-6 flex flex-col">
               <h3 className={`font-bold text-white leading-tight group-hover:text-[#e99b63] transition-colors duration-300 ${
                  index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'
               }`}>
                  {project.title}
               </h3>
               
               {index === 0 && (
                  <p className="hidden lg:block mt-4 text-gray-400 text-lg max-w-2xl leading-relaxed">
                     {project.description}
                  </p>
               )}
            </div>
          </div>
        ))}
      </div>

      {/* See More Projects Button */}
      <div className="flex justify-center mt-20 relative z-10">
        <a 
          href="https://github.com/Ank-esh-kumar?tab=repositories" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-3 px-8 py-4 bg-[#111] border border-[#333] rounded-full text-white font-semibold tracking-wider transition-all duration-300 hover:bg-[#e99b63] hover:text-black hover:border-[#e99b63] hover:shadow-[0_0_20px_rgba(233,155,99,0.4)]"
        >
          See More Projects
          <i className='bx bxl-github text-2xl group-hover:scale-110 transition-transform duration-300'></i>
        </a>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
          <div 
            className="bg-[#111] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row animate-modal-in z-10"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Close Button */}
            <button 
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-20 p-2 text-white hover:text-[#e99b63] transition-all duration-300"
            >
              <i className='bx bx-x text-3xl'></i>
            </button>

            {/* Modal Image */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
               <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                loading="lazy"
                className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent md:bg-gradient-to-t md:from-black/80 md:to-transparent opacity-60"></div>
            </div>

            {/* Modal Content */}
            <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-[#111] max-h-[90vh] overflow-y-auto">
              <h3 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#e99b63] to-white">
                {selectedProject.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-6">
                <h4 className="text-xs text-gray-500 uppercase tracking-widest mb-3">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-sm bg-[#1a1a1a] text-gray-300 rounded-md flex items-center gap-2">
                      <i className={tech.icon}></i> {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Code Distribution Stats */}
              <div className="mb-8">
                 <div className="mb-6">
                   <h4 className="text-xs text-gray-500 uppercase tracking-widest">Code Distribution</h4>
                 </div>
                 
                 <div className="flex items-end gap-6 h-32 px-2">
                    {selectedProject.languages.map((lang, i) => (
                       <div key={i} className="flex flex-col items-center gap-3">
                          <div className="relative w-3 md:w-4 h-24 bg-[#222] rounded-full flex items-end overflow-hidden">
                             <div 
                                className="w-full rounded-full transition-all duration-1000 ease-out"
                                style={{ 
                                   height: animateBars ? `${lang.percentage}%` : '0%', 
                                   backgroundColor: lang.color 
                                }}
                             ></div>
                          </div>
                          <div className="text-center">
                             <i className={`${lang.icon} text-2xl mb-1 text-gray-400`}></i>
                             <div className="text-[10px] text-gray-500 font-medium">
                                {lang.percentage}%
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-auto">
                <a href={selectedProject.links.demo} className="flex-1 text-center py-3 bg-[#e99b63] text-black font-semibold rounded-xl hover:bg-white transition-colors duration-300 flex items-center justify-center gap-2 group">
                  <i className='bx bx-link-external group-hover:rotate-45 transition-transform duration-300'></i> Live Demo
                </a>
                <a href={selectedProject.links.code} className="flex-1 text-center py-3 bg-[#1a1a1a] text-white font-semibold rounded-xl hover:bg-[#333] hover:text-[#e99b63] transition-colors duration-300 flex items-center justify-center gap-2">
                  <i className='bx bxl-github text-xl'></i> Code
                </a>
              </div>
            </div>

          </div>
          
          <div className="absolute inset-0 z-0" onClick={handleCloseModal}></div>
        </div>
      )}

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal-in {
          animation: modalIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Projects;