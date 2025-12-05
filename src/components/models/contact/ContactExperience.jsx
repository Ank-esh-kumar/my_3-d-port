import React, { useEffect } from 'react';

const ContactExperience = () => {
  useEffect(() => {
    // Dynamically load the specific Spline viewer script version you requested
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.12.6/build/spline-viewer.js';
    document.head.appendChild(script);

    // Cleanup script on component unmount
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    // Container ensures the model fills the available space
    // min-h-[500px] prevents collapse on loading
    <div className="w-full h-full min-h-[500px] bg-[#1a1a1a] relative overflow-hidden rounded-3xl">
       
       {/* The Spline Viewer Custom Element */}
       <spline-viewer
        url="https://prod.spline.design/PgALpuLn5blx3FJJ/scene.splinecode"
         // Ensure the viewer takes up the full container space
         style={{ width: '100%', height: '100%' }}
       />

       {/* Optional: Overlay to blend edges if the background color doesn't match perfectly */}
       <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-20"></div>
    </div>
  );
};

export default ContactExperience;