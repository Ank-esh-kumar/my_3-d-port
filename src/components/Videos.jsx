import React, { useRef, useEffect, useState } from 'react';

const Videos = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Mock Data - Added videoUrl for playback
  const videos = [
    {
      id: 1,
      title: "Building a SaaS Platform from Scratch",
      description: "A complete walkthrough of architecture, database design, and frontend integration.",
      category: "Tutorial",
      duration: "12:45",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/lxRwEPncfjw", // Example YouTube Embed
      views: "1.2k"
    },
    {
      id: 2,
      title: "The Future of AI in Web Development",
      description: "Exploring how LLMs are changing the way we write code and design interfaces.",
      category: "Tech Talk",
      duration: "08:30",
      thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/Imp_sm8g_6Q",
      views: "850"
    },
    {
      id: 3,
      title: "Advanced UI Animations with GSAP",
      description: "Learn how to create award-winning website animations and transitions.",
      category: "Design",
      duration: "15:20",
      thumbnail: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/5i2l-YFqGkE",
      views: "2.1k"
    },
    {
      id: 4,
      title: "Next.js 14 vs React: What Changed?",
      description: "Deep dive into Server Components, Actions, and the new App Router.",
      category: "Coding",
      duration: "45:00",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/Sklc_fQBmcs",
      views: "3.4k"
    },
    {
      id: 5,
      title: "My Developer Setup & Workflow",
      description: "Tools, extensions, and hardware I use to stay productive.",
      category: "Vlog",
      duration: "10:15",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU",
      views: "900"
    }
  ];

  const scrollContainerRef = useRef(null);

  // Load Boxicons dynamically
  useEffect(() => {
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    return () => {
      document.head.removeChild(boxiconsLink);
    };
  }, []);

  // Scroll Handler
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="videos" className=" bg-black text-white py-10 px-4 sm:px-8 relative overflow-hidden flex flex-col justify-center">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-[#e99b63] opacity-[0.04] rounded-full blur-[100px] -translate-x-1/2 pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col items-center mb-16 relative z-10 text-center animate-fadeInUp">
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bx-video text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">Content Creation</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Videos <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white"></span>
        </h2>
      </div>

      {/* Carousel Container */}
      <div className="relative w-full max-w-7xl mx-auto z-10 group/carousel">
        
        {/* Navigation Buttons */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-[#222]/80 backdrop-blur-md border border-[#333] text-white hover:bg-[#e99b63] hover:border-[#e99b63] hover:text-black transition-all duration-300 shadow-lg opacity-0 group-hover/carousel:opacity-100 disabled:opacity-30"
        >
          <i className='bx bx-chevron-left text-3xl'></i>
        </button>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-[#222]/80 backdrop-blur-md border border-[#333] text-white hover:bg-[#e99b63] hover:border-[#e99b63] hover:text-black transition-all duration-300 shadow-lg opacity-0 group-hover/carousel:opacity-100 disabled:opacity-30"
        >
          <i className='bx bx-chevron-right text-3xl'></i>
        </button>

        {/* Scrollable Track */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-10 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video, index) => (
            <div 
              key={index}
              className="min-w-[300px] md:min-w-[380px] snap-center group relative bg-[#111] border border-[#222] rounded-3xl overflow-hidden hover:border-[#e99b63]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(233,155,99,0.1)]"
            >
              
              {/* Thumbnail Container */}
              <div 
                className="relative h-48 overflow-hidden cursor-pointer"
                onClick={() => setSelectedVideo(video)} // Open Modal on Click
              >
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors duration-300">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-[#e99b63] group-hover:border-[#e99b63] transition-all duration-300">
                    <i className='bx bx-play text-3xl text-white ml-1'></i>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-mono font-medium border border-white/10">
                  {video.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#e99b63]">{video.category}</span>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <i className='bx bx-show'></i> {video.views}
                  </div>
                </div>
                
                <h3 
                  onClick={() => setSelectedVideo(video)}
                  className="text-xl font-bold leading-tight mb-2 group-hover:text-[#e99b63] transition-colors line-clamp-2 cursor-pointer"
                >
                  {video.title}
                </h3>
                
                <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-4">
                  {video.description}
                </p>

                <button 
                  onClick={() => setSelectedVideo(video)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#e99b63] transition-colors"
                >
                  Watch Video <i className='bx bx-right-arrow-alt'></i>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          
          {/* Modal Container */}
          <div className="relative w-full max-w-5xl bg-black border border-[#333] rounded-2xl overflow-hidden shadow-2xl animate-scaleUp">
            
            {/* Header / Close Bar */}
            <div className="flex justify-between items-center p-4 border-b border-[#222] bg-[#111]">
              <h3 className="text-lg font-bold text-gray-200 truncate pr-4">{selectedVideo.title}</h3>
              <button 
                onClick={() => setSelectedVideo(null)}
                className="p-2 rounded-full hover:bg-[#333] text-gray-400 hover:text-white transition-colors"
              >
                <i className='bx bx-x text-2xl'></i>
              </button>
            </div>

            {/* Video Player Wrapper (16:9 Aspect Ratio) */}
            <div className="relative w-full aspect-video bg-black">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src={`${selectedVideo.videoUrl}?autoplay=1`} // Autoplay when opened
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

          </div>

          {/* Backdrop Click to Close */}
          <div className="absolute inset-0 -z-10" onClick={() => setSelectedVideo(null)}></div>
        </div>
      )}

      <style>{`
        /* Hide scrollbar utility */
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

    </section>
  );
};

export default Videos;