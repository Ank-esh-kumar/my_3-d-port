import React, { useState, useEffect } from 'react';
import 'boxicons/css/boxicons.min.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "PORTFOLIO";

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Typewriter Effect Logic
  useEffect(() => {
    let timer;

    const startAnimation = () => {
      let currentIndex = 0;
      setShowCursor(true); // Ensure cursor is visible/blinking at start

      const typeChar = () => {
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex));
          currentIndex++;
          timer = setTimeout(typeChar, 200); // Typing speed
        } else {
          // Finished typing, wait 10 seconds then restart
          timer = setTimeout(() => {
            startAnimation();
          }, 10000);
        }
      };

      typeChar();
    };

    startAnimation();

    return () => clearTimeout(timer);
  }, []);

  // Reusable class string for the navigation links
  const navLinkClasses = "relative text-base tracking-wider transition-colors duration-300 hover:text-[#e99b63] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#e99b63] after:transition-all after:duration-500 after:ease-in-out hover:after:w-full";

  return (
    <header className="flex items-center justify-between py-4 px-4 lg:px-20 sticky top-0 z-50 bg-black/50 backdrop-blur-md transition-all duration-300"> 
      
      {/* Typewriter Logo */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter m-0 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent cursor-pointer transition-all duration-500 ease-out hover:from-[#e99b63] hover:to-white hover:tracking-widest hover:drop-shadow-[0_0_15px_rgba(233,155,99,0.5)]">
        {displayText}
        {/* Blinking Cursor */}
        <span className={`inline-block w-1 h-8 md:h-10 ml-1 bg-[#e99b63] align-middle ${showCursor ? 'animate-blink' : 'hidden'}`}></span>
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-12 text-white">
        <a className={navLinkClasses} href="#hero">Intro</a>
        <a className={navLinkClasses} href="#career">Career</a>
        <a className={navLinkClasses} href="#projects">Projects</a>
        <a className={navLinkClasses} href="#skills">Skills</a>
        <a className={navLinkClasses} href="#certificates">Certificates</a>
        <a className={navLinkClasses} href="#videos">Videos</a>
      </nav>

      {/* Desktop Button */}
      <a 
        href="#contact"
        className="hidden md:block bg-[#a7a7a7] text-black px-6 py-2 rounded-full border-none font-medium hover:bg-white transition-all duration-500 cursor-pointer no-underline hover:scale-105 active:scale-95"
      >
        Get In Touch
      </a>

      {/* Mobile Menu Button */}
      <button onClick={toggleMenu} className='md:hidden text-3xl p-2 cursor-pointer text-white border-none bg-transparent hover:text-[#e99b63] transition-colors'>
        <i className={`bx ${isMenuOpen ? 'bx-x' : 'bx-menu'}`}></i>
      </button>

      {/* Mobile Menu */}
      <div 
        className={`${isMenuOpen ? 'flex opacity-100' : 'hidden opacity-0'} 
        fixed top-16 left-0 right-0 bottom-0 h-screen
        z-40 
        bg-black/95 backdrop-blur-xl 
        justify-center items-start pt-10 text-white transition-opacity duration-300 ease-in-out`}
      >
        <nav className='flex flex-col gap-8 items-center text-xl'>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#hero">About Me</a>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#career">Career</a>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#projects">Projects</a>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#skills">Skills</a>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#certificates">Certificates</a>
          <a onClick={toggleMenu} className="tracking-wider transition-colors hover:text-[#e99b63]" href="#videos">Videos</a> 
          <a onClick={toggleMenu} className="tracking-wider text-[#e99b63] font-bold mt-4 border border-[#e99b63] px-6 py-2 rounded-full hover:bg-[#e99b63] hover:text-black transition-all" href="#contact">Get In Touch</a> 
        </nav>
      </div>

      {/* Custom Keyframes for Blink */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>

    </header>
  )
}

export default Header;