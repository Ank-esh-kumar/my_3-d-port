import React from 'react';
import 'boxicons/css/boxicons.min.css';

const Skills = () => {
  const skills = [
    {
      title: "Python",
      icon: "bx bxl-python",
      color: "#306998",
      fillGradient: "from-[#306998]/90 to-[#306998]/40", 
      textColor: "group-hover:text-[#FFD43B]"
    },
    {
      title: "Backend",
      icon: "bx bxl-nodejs",
      color: "#68A063",
      fillGradient: "from-[#68A063]/90 to-[#68A063]/40",
      textColor: "group-hover:text-white"
    },
    {
      title: "Git",
      icon: "bx bxl-git",
      color: "#F1502F", // Git Orange-Red
      fillGradient: "from-[#F1502F]/90 to-[#F1502F]/40",
      textColor: "group-hover:text-white"
    },
    {
      title: "Frontend",
      icon: "bx bxl-react",
      color: "#61DAFB",
      fillGradient: "from-[#61DAFB]/90 to-[#61DAFB]/40",
      textColor: "group-hover:text-black"
    },
    {
      title: "Flutter",
      icon: "bx bxl-flutter",
      color: "#02569B",
      fillGradient: "from-[#02569B]/90 to-[#29B6F6]/40",
      textColor: "group-hover:text-white"
    },
    {
      title: "Data Analysis",
      icon: "bx bxs-bar-chart-alt-2",
      color: "#FF5722",
      fillGradient: "from-[#FF5722]/90 to-[#FF8A65]/40",
      textColor: "group-hover:text-white"
    }
  ];

  return (
    <section id="skills" className=" bg-black text-white py-10 px-4 sm:px-6 lg:px-10 relative overflow-hidden flex flex-col items-center justify-center">
      
      {/* Header */}
      <div className="flex flex-col items-center mb-16 relative z-10 text-center">
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bxs-heart text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">What I Bring</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          My Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Skills</span>
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full max-w-[85rem] relative z-10">
        {skills.map((skill, index) => (
          <div 
            key={index}
            // Added animate-fadeInUp with opacity-0 default to ensure smooth entry
            className="group relative h-[320px] rounded-[3rem] bg-[#111] border border-[#222] overflow-hidden cursor-pointer transition-all duration-300 hover:border-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] opacity-0 animate-fadeInUp"
            style={{ 
              animationDelay: `${index * 0.1}s`, // Staggered entry
              animationFillMode: 'forwards' 
            }}
          >
            {/* Glass Effect Vertical Fill */}
            {/* Added will-change-transform for performance */}
            <div 
              className={`absolute bottom-0 left-0 w-full bg-gradient-to-t ${skill.fillGradient} backdrop-blur-[4px] transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-full will-change-[height]`}
            ></div>

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 z-10 transition-colors duration-300">
              
              {/* Icon Wrapper for Floating Animation */}
              {/* Added will-change-transform to optimize the infinite float */}
              <div 
                className="animate-float mb-6 will-change-transform"
                style={{ animationDelay: `${index * 0.2 + 0.5}s` }} // Offset float to start after card enters
              >
                <i 
                  className={`${skill.icon} text-6xl lg:text-5xl xl:text-7xl transition-all duration-500 transform group-hover:scale-110 group-hover:-rotate-12 drop-shadow-lg ${skill.textColor}`}
                  style={{ color: skill.color }}
                ></i>
              </div>
              
              {/* Title */}
              <h3 className={`text-lg md:text-xl font-bold text-center transition-colors duration-300 text-gray-300 group-hover:text-white drop-shadow-md`}>
                {skill.title}
              </h3>
              
              {/* Pill Tag */}
              <div className="mt-4 px-3 py-1 rounded-full border border-white/10 bg-black/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                 <span className="text-[10px] font-medium uppercase tracking-wider text-white">Expertise</span>
              </div>
            </div>

            {/* Noise Texture Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>

          </div>
        ))}
      </div>

      {/* Animation Keyframes */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Skills;