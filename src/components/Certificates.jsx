import React, { useEffect } from 'react';

const Certificates = () => {
  const certifications = [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "Aug 2024",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Placeholder for actual cert image
      link: "#",
      color: "#FF9900"
    },
    {
      title: "Meta Front-End Developer Professional",
      issuer: "Coursera & Meta",
      date: "June 2024",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#",
      color: "#0668E1"
    },
    {
      title: "Google Data Analytics Certificate",
      issuer: "Google",
      date: "Jan 2024",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "#",
      color: "#4285F4"
    }
  ];

  const achievements = [
    {
      title: "Participated in Global AI Hackathon",
      organization: "TechGurus Inc.",
      description: "Built an AI-powered accessibility tool for the visually impaired.",
      icon: "bx-trophy",
      color: "text-yellow-400"
    },
    {
      title: "Best UI/UX Design Award",
      organization: "Dribbble Meetup 2023",
      description: "Recognized for designing the most intuitive mobile banking interface.",
      icon: "bx-star",
      color: "text-purple-400"
    },
    {
      title: "Open Source Contributor Badge",
      organization: "GitHub",
      description: "Contributed critical bug fixes to the React Core repository.",
      icon: "bx-git-pull-request",
      color: "text-[#e99b63]"
    }
  ];

  useEffect(() => {
    // Dynamically load Boxicons
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    return () => {
      document.head.removeChild(boxiconsLink);
    };
  }, []);

  return (
    <section id="certificates" className=" bg-black text-white py-10 px-4 sm:px-8 lg:px-20 relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#e99b63] opacity-5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500 opacity-5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col items-center mb-20 relative z-10 text-center animate-fadeInUp" style={{ animationFillMode: 'forwards' }}>
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bx-medal text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">Validating My Skills</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Achievements</span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* --- LEFT COLUMN: CERTIFICATES (Grid) --- */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <h3 className="text-2xl font-bold flex items-center gap-3 mb-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <i className='bx bx-certification text-[#e99b63]'></i> Licenses & Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <a 
                href={cert.link}
                key={index}
                // Optimized Hover: increased duration, added ease-out, and translate effect
                className="group relative bg-[#111] border border-[#222] rounded-2xl overflow-hidden hover:border-[#e99b63]/50 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl block opacity-0 animate-fadeInUp will-change-transform"
                style={{ 
                  animationDelay: `${index * 0.15 + 0.2}s`, // Staggered delay
                  animationFillMode: 'forwards' 
                }}
              >
                {/* Image Section */}
                <div className="h-40 overflow-hidden relative">
                   <img 
                     src={cert.image} 
                     alt={cert.title} 
                     className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 opacity-60 group-hover:opacity-100"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent"></div>
                   
                   {/* External Link Icon Overlay */}
                   <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out translate-y-2 group-hover:translate-y-0">
                      <i className='bx bx-link-external text-white'></i>
                   </div>
                </div>

                {/* Text Content */}
                <div className="p-6 relative">
                   {/* Decorative Line */}
                   <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent group-hover:via-[#e99b63] transition-colors duration-500"></div>
                   
                   <h4 className="text-lg font-bold leading-tight mb-2 group-hover:text-[#e99b63] transition-colors duration-300">{cert.title}</h4>
                   <div className="flex justify-between items-end">
                      <div>
                        <p className="text-sm text-gray-400">{cert.issuer}</p>
                        <p className="text-xs text-gray-500 mt-1">Issued {cert.date}</p>
                      </div>
                      <i className='bx bxs-check-shield text-2xl text-[#333] group-hover:text-[#e99b63] transition-all duration-300 transform group-hover:scale-110'></i>
                   </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* --- RIGHT COLUMN: ACHIEVEMENTS (List) --- */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <h3 className="text-2xl font-bold flex items-center gap-3 mb-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            <i className='bx bx-trophy text-yellow-500'></i> Honors & Awards
          </h3>

          <div className="flex flex-col gap-4">
            {achievements.map((item, index) => (
              <div 
                key={index} 
                // Optimized Hover: added horizontal slide on hover
                className="relative bg-[#111] border border-[#222] p-6 rounded-2xl flex items-start gap-4 transition-all duration-500 ease-out hover:bg-[#161616] hover:border-[#333] hover:translate-x-2 opacity-0 animate-fadeInUp will-change-transform"
                style={{ 
                  animationDelay: `${index * 0.15 + 0.5}s`, // Staggered delay starts after certificates
                  animationFillMode: 'forwards' 
                }}
              >
                {/* Icon Box */}
                <div className={`p-3 rounded-xl bg-[#0a0a0a] border border-[#222] ${item.color} shadow-inner transition-transform duration-500 group-hover:scale-110`}>
                   <i className={`bx ${item.icon} text-2xl`}></i>
                </div>

                {/* Content */}
                <div>
                   <h4 className="text-lg font-bold text-gray-200 group-hover:text-white transition-colors">{item.title}</h4>
                   <p className="text-sm text-[#e99b63] mb-2 font-mono">{item.organization}</p>
                   <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                </div>

                {/* Side Glow Line */}
                <div className="absolute left-0 top-6 bottom-6 w-1 bg-[#222] rounded-r-full group-hover:bg-[#e99b63] transition-colors duration-500"></div>
              </div>
            ))}
            
            {/* 'More' Placeholder */}
            <div 
              className="p-4 border border-dashed border-[#333] rounded-2xl text-center text-gray-500 text-sm hover:text-gray-300 hover:border-gray-500 transition-all duration-300 cursor-pointer opacity-0 animate-fadeInUp"
              style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
            >
               + More achievements loading...
            </div>
          </div>
        </div>

      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>

    </section>
  );
};

export default Certificates;