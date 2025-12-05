import React, { useEffect } from 'react';

const BrandCarousel = () => {
  const brands = [
    { name: "Google", icon: "bx bxl-google", color: "#DB4437" },
    { name: "Meta", icon: "bx bxl-meta", color: "#0668E1" },
    { name: "Spotify", icon: "bx bxl-spotify", color: "#1DB954" },
    { name: "Amazon", icon: "bx bxl-amazon", color: "#FF9900" },
    { name: "Microsoft", icon: "bx bxl-microsoft", color: "#F25022" },
    { name: "Apple", icon: "bx bxl-apple", color: "#A2AAAD" },
    { name: "Airbnb", icon: "bx bxl-airbnb", color: "#FF5A5F" },
    { name: "Stripe", icon: "bx bxl-stripe", color: "#635BFF" },
  ];

  // Duplicate list for seamless infinite scroll
  const carouselItems = [...brands, ...brands];

  useEffect(() => {
    // 1. Dynamically load Boxicons
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    // 2. Dynamically load Spline Viewer Script
    const splineScript = document.createElement('script');
    splineScript.type = 'module';
    splineScript.src = 'https://unpkg.com/@splinetool/viewer@1.9.0/build/spline-viewer.js';
    document.head.appendChild(splineScript);

    return () => {
      document.head.removeChild(boxiconsLink);
      document.head.removeChild(splineScript);
    };
  }, []);

  return (
    <section id="brands" className="h-screen bg-black text-white relative overflow-hidden flex flex-col">
      
      {/* --- UPPER HALF: Header & Carousel --- */}
      <div className="h-1/2 w-full flex flex-col justify-center items-center relative z-10 px-4 bg-gradient-to-b from-black via-black to-transparent">
        
        {/* Content Container */}
        <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
          
          {/* Header */}
          <div className="text-center mb-10">
             <span className="text-[#e99b63] font-mono text-sm tracking-widest uppercase mb-2 block animate-pulse">Top Techs</span>
             <h2 className="text-3xl md:text-5xl font-bold">
               Global Innovators <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white"></span>
             </h2>
          </div>

          {/* Infinite Auto-Scrolling Carousel */}
          <div className="w-full relative overflow-hidden mask-linear-fade">
            
            {/* Gradient Masks for edges */}
            <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-20"></div>
            <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-20"></div>

            {/* Scrolling Track */}
            <div className="flex gap-8 w-max animate-scroll">
              {carouselItems.map((brand, index) => (
                <div 
                  key={index}
                  className="group relative w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-[#111]/40 backdrop-blur-md border border-white/5 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[#111]/80 hover:border-[#e99b63]/30 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(233,155,99,0.1)]"
                >
                  {/* Icon */}
                  <i 
                     className={`text-4xl md:text-5xl mb-3 transition-all duration-300 group-hover:scale-110`}
                     style={{ color: brand.color }}
                  >
                      <span className={brand.icon}></span>
                  </i>
                  
                  {/* Name */}
                  <span className="text-gray-400 text-sm font-medium tracking-wide group-hover:text-white transition-colors">
                    {brand.name}
                  </span>

                  {/* Hover Glow */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[#e99b63]/10 to-transparent pointer-events-none"></div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* --- LOWER HALF: 3D Spline Object --- */}
      <div className="h-1/2 w-full relative z-0">
        <spline-viewer url="https://prod.spline.design/POBCF2EC-p7gaEKF/scene.splinecode"></spline-viewer>
        
        {/* Optional: Bottom gradient overlay to blend smoothly into next section if needed */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
      </div>

      {/* Custom Keyframes for Infinite Scroll */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

    </section>
  );
};

export default BrandCarousel;