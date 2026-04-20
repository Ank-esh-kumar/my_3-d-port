import React, { useEffect } from 'react';
import 'boxicons/css/boxicons.min.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "GitHub", icon: "bx bxl-github", url: "https://github.com/Ank-esh-kumar" },
    { name: "LinkedIn", icon: "bx bxl-linkedin", url: "https://www.linkedin.com/in/ankesh-kumar-22e08/" },
    { name: "Twitter", icon: "bx bxl-twitter", url: "https://x.com/Ankeshkuma54254" },
    { name: "Instagram", icon: "bx bxl-instagram", url: "https://instagram.com/ankesh_kumar_singh___" },
    // { name: "Email", icon: "bx bx-envelope", url: "mailto:your@email.com" },
  ];

  useEffect(() => {
    // Ensure Boxicons is loaded if this component is used independently
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    return () => {
      document.head.removeChild(boxiconsLink);
    };
  }, []);

  return (
    <footer className="relative z-50 bg-black/50 backdrop-blur-md border-t border-[#222] text-white py-8 px-4 sm:px-8 lg:px-20 overflow-hidden">
      
      {/* Background Decor (Optional glow) */}
      <div className="absolute bottom-0 left-1/2 w-[300px] h-[300px] bg-[#e99b63] opacity-[0.03] rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left: Copyright & Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold tracking-tight mb-1">
            Ankesh<span className="text-[#e99b63]">.</span>Dev
          </h2>
          <p className="text-sm text-gray-500 font-medium">
            © {currentYear} Ankesh Kumar. All rights reserved.
          </p>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="group relative p-3 rounded-full bg-[#111] border border-[#333] text-gray-400 hover:text-white hover:border-[#e99b63] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(233,155,99,0.3)]"
            >
              <i className={`${social.icon} text-xl transition-transform group-hover:scale-110`}></i>
              
              {/* Tooltip */}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#e99b63] text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                {social.name}
              </span>
            </a>
          ))}
        </div>

      </div>
    </footer>
  );
};

export default Footer;