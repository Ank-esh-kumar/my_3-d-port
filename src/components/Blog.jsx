import React, { useState, useEffect } from 'react';
// 1. Import your new Guide Components
import TailwindGuide from './TailwindGuide';
import AiAgentsGuide from './AiAgentsGuide';
// FIX: Corrected import path from './ReactHook' to './ReactHooksGuide'
import ReactHooksGuide from './ReactHook';

const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Mock Data for Blogs
  const blogs = [
    {
      id: 1,
      title: "The Definitive Guide to React Hooks", // Updated title to match the component
      excerpt: "A clean, practical deep-dive into the core hooks (useState, useEffect, useRef) that power 90% of modern React applications.",
      date: "Dec 6, 2025",
      readTime: "20 min guide",
      category: "React",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      type: "component", 
      component: ReactHooksGuide 
    },
    {
      id: 2,
      title: "Mastering Tailwind CSS for Modern UI",
      excerpt: "A deep dive into utility-first CSS and how to build responsive, dark-mode ready interfaces in record time.",
      date: "Sep 28, 2024",
      readTime: "15 min guide",
      category: "Frontend",
      image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      type: "component", 
      component: TailwindGuide
    },
    {
      id: 3,
      title: "AI Agents: The Next Frontier",
      excerpt: "Understanding autonomous AI agents and how they are moving beyond simple chatbots to perform complex tasks.",
      date: "Nov 05, 2024",
      readTime: "10 min read",
      category: "Artificial Intelligence",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      type: "component",
      component: AiAgentsGuide
    }
  ];

  useEffect(() => {
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    return () => {
      document.head.removeChild(boxiconsLink);
    };
  }, []);

  // Effect to handle body scroll locking
  useEffect(() => {
    if (selectedArticle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Cleanup function to ensure scroll is restored if component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedArticle]);

  // Handle Card Click
  const handleReadArticle = (blog) => {
    if (blog.type === 'component') {
      // FIX: Wrap the component in a function so React doesn't execute it as a state updater
      setSelectedArticle(() => blog.component);
    } else {
      window.open(blog.link, '_blank', 'noopener,noreferrer');
    }
  };

  // Close Overlay
  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  return (
    <section id="blogs" className="min-h-screen bg-black text-white py-20 px-4 sm:px-8 lg:px-20 relative overflow-hidden flex flex-col justify-center">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#e99b63] opacity-[0.03] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col items-center mb-16 relative z-10 text-center animate-fadeInUp">
        <div className="flex items-center gap-2 mb-4 bg-[#222] px-4 py-1.5 rounded-full border border-[#333]">
           <i className='bx bx-pen text-[#e99b63]'></i>
           <span className="text-gray-300 text-xs font-medium uppercase tracking-widest">Thoughts & Insights</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold">
          Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Articles</span>
        </h2>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10">
        {blogs.map((blog, index) => (
          <div 
            key={index}
            onClick={() => handleReadArticle(blog)}
            className="group relative bg-[#111] border border-[#222] rounded-3xl overflow-hidden hover:border-[#e99b63]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col animate-fadeInUp cursor-pointer"
            style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
          >
            {/* Image Container */}
            <div className="h-56 overflow-hidden relative">
               <img 
                 src={blog.image} 
                 alt={blog.title} 
                 className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#111] to-transparent opacity-80"></div>
               
               {/* Category Badge */}
               <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-medium text-[#e99b63]">
                 {blog.category}
               </div>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-grow">
               <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-mono">
                  <span>{blog.date}</span>
                  <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                  <span>{blog.readTime}</span>
               </div>

               <h3 className="text-xl font-bold leading-tight mb-4 group-hover:text-[#e99b63] transition-colors">
                 {blog.title}
               </h3>

               <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 mb-6 flex-grow">
                 {blog.excerpt}
               </p>

               <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:gap-3 transition-all">
                  Read Article <i className='bx bx-right-arrow-alt text-xl text-[#e99b63]'></i>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULL SCREEN ARTICLE OVERLAY */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100] bg-black overflow-y-auto animate-fadeIn">
          {/* Close Button */}
          <button 
            onClick={handleCloseArticle}
            className="fixed top-6 right-6 z-[110] bg-black/50 backdrop-blur-md p-3 rounded-full text-white hover:text-[#e99b63] hover:bg-black border border-[#333] transition-all shadow-xl group"
          >
            <i className='bx bx-x text-3xl group-hover:rotate-90 transition-transform duration-300'></i>
          </button>

          {/* Render the Selected Guide Component */}
          {React.createElement(selectedArticle)}
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0; /* Start hidden for animation */
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>

    </section>
  );
};

export default Blog;