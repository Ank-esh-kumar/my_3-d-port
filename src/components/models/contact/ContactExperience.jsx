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
    // Removed bg-[#1a1a1a] and rounded-3xl to eliminate the "box" look
    // Kept w-full h-full to maintain layout sizing
    <div className="w-full h-full min-h-[500px] relative">
       
       {/* The Spline Viewer Custom Element */}
       <spline-viewer 
        url="https://prod.spline.design/IXKnsyMwIpxBH2KZ/scene.splinecode"
         // Ensure the viewer takes up the full container space and has a transparent background
         style={{ width: '100%', height: '100%', background: 'transparent' }}
       ></spline-viewer>

    </div>
  );
};

export default ContactExperience;