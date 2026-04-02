import React, { useEffect } from "react";

// === CONFIG ===
const AUTHOR_IMG = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80";
const PDF_DOWNLOAD = "#"; 

const THEME = {
  primary: "#e99b63", // Your Portfolio Orange
  bg: "#000000",      // Black
  cardBg: "#111111",  // Dark Grey for cards
  text: "#ffffff",
  textMuted: "#9ca3af" // Gray-400
};

export default function ReactHooksGuide() {
  // Ensure Boxicons is loaded
  useEffect(() => {
    const boxiconsLink = document.createElement('link');
    boxiconsLink.rel = 'stylesheet';
    boxiconsLink.href = 'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css';
    document.head.appendChild(boxiconsLink);

    return () => {
      document.head.removeChild(boxiconsLink);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white antialiased font-sans selection:bg-[#e99b63] selection:text-black">
      
      {/* Background Ambience (Matching your Portfolio) */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-[#e99b63] opacity-[0.05] rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-[#656565] opacity-[0.05] rounded-full blur-[120px] pointer-events-none"></div>

      {/* NAVBAR */}
      <nav className="w-full border-b border-[#222] bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 group cursor-pointer no-underline">
                <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center group-hover:bg-[#e99b63] transition-colors">
                    <i className='bx bx-chevron-left text-xl text-white group-hover:text-black'></i>
                </div>
                <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Back to Portfolio</span>
            </a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a href="#usestate" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">useState</a>
            <a href="#useeffect" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">useEffect</a>
            <a href="#useref" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">useRef</a>
            <a href={PDF_DOWNLOAD} className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full border border-[#e99b63] text-[#e99b63] hover:bg-[#e99b63] hover:text-black transition-all shadow-[0_0_10px_rgba(233,155,99,0.1)] hover:shadow-[0_0_20px_rgba(233,155,99,0.4)]">
              <i className='bx bxs-file-pdf text-lg'></i> Download Guide
            </a>
          </div>
        </div>
      </nav>

      {/* HERO / COVER */}
      <header className="relative border-b border-[#222]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Text */}
          <div className="lg:col-span-7 relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <img src={AUTHOR_IMG} alt="avatar" className="w-10 h-10 rounded-full object-cover border border-[#333]" />
              <div>
                <div className="text-sm font-bold text-gray-200">Ankesh Kumar</div>
                <div className="text-xs text-[#e99b63]">Published: Dec 6, 2025</div>
              </div>
            </div>

            <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              The Definitive Guide to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e99b63] to-white">React Hooks</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl leading-relaxed mb-8 border-l-2 border-[#e99b63] pl-6">
              Stop guessing. A clean, practical deep-dive into the core hooks that power 90% of modern React applications.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <a href="#read" className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold bg-white text-black hover:bg-[#e99b63] transition-all">
                Start Reading <i className='bx bx-down-arrow-alt text-xl'></i>
              </a>
            </div>
          </div>

          {/* Right: Visual / Card */}
          <div className="lg:col-span-5 relative z-10">
            <div className="rounded-3xl p-1 bg-gradient-to-br from-[#333] to-black">
                <div className="rounded-[1.3rem] p-8 bg-[#111] relative overflow-hidden group">
                
                {/* Glow Effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e99b63] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="flex items-center gap-4 relative z-10 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-[#e99b63]">
                    <i className='bx bxl-react text-4xl animate-spin-slow'></i>
                    </div>
                    <div>
                    <div className="text-xl font-bold text-white">React Hooks</div>
                    <div className="text-sm text-gray-500">2025 Edition</div>
                    </div>
                </div>

                <ul className="grid grid-cols-1 gap-3 relative z-10">
                    <li className="flex items-center gap-3 p-3 rounded-xl bg-black/50 border border-[#222] text-sm text-gray-300">
                    <i className='bx bx-check-circle text-[#e99b63] text-lg'></i>
                    <span><strong>useState</strong> for local memory</span>
                    </li>
                    <li className="flex items-center gap-3 p-3 rounded-xl bg-black/50 border border-[#222] text-sm text-gray-300">
                    <i className='bx bx-check-circle text-[#e99b63] text-lg'></i>
                    <span><strong>useEffect</strong> for side-effects</span>
                    </li>
                    <li className="flex items-center gap-3 p-3 rounded-xl bg-black/50 border border-[#222] text-sm text-gray-300">
                    <i className='bx bx-check-circle text-[#e99b63] text-lg'></i>
                    <span><strong>useRef</strong> for persistence</span>
                    </li>
                </ul>
                </div>
            </div>
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-16" id="read">
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3 hidden lg:block sticky top-24 self-start">
            <div className="p-6 rounded-2xl border border-[#222] bg-[#111]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Table of Contents</h3>
              <nav className="flex flex-col gap-1 text-sm border-l border-[#333]">
                {['What are Hooks?', 'useState', 'useEffect', 'useRef', 'Custom Hooks', 'References'].map((item, i) => (
                  <a 
                    key={i} 
                    href={`#${item.split(' ')[0].toLowerCase()}`} 
                    className="block py-2 pl-4 text-gray-400 hover:text-[#e99b63] hover:border-l hover:border-[#e99b63] -ml-[1px] transition-all"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Article Body */}
          <div className="lg:col-span-9">
            
            {/* Intro */}
            <section id="what" className="mb-16 scroll-mt-28">
              <h2 className="text-3xl font-bold mb-6 text-white flex items-center gap-3">
                <i className='bx bx-question-mark text-[#e99b63]'></i> What Are Hooks?
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Hooks are special functions that let you "hook into" React state and lifecycle features from function components. They allow you to reuse stateful logic without changing your component hierarchy.
              </p>
            </section>

            {/* useState */}
            <section id="usestate" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-[#e99b63]/10 text-[#e99b63] border border-[#e99b63]/20">
                    <i className='bx bx-data text-2xl'></i>
                </span>
                <h3 className="text-2xl font-bold text-white">useState</h3>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                <code>useState</code> is the bread and butter of React. It gives your functional component a "memory". It returns a pair: the current state value and a function to update it.
              </p>
              
              {/* Code Block */}
              <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#222] shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#222]">
                    <span className="text-xs font-mono text-gray-500">Counter.jsx</span>
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    </div>
                </div>
                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed">
                        <span className="text-purple-400">const</span> <span className="text-yellow-200">[</span>count, setCount<span className="text-yellow-200">]</span> = <span className="text-blue-400">useState</span>(<span className="text-[#e99b63]">0</span>);
                        <br/><br/>
                        <span className="text-gray-500">// Update state</span>
                        <br/>
                        <span className="text-blue-300">&lt;button</span> <span className="text-purple-300">onClick</span>={'{}'}() =&gt; <span className="text-blue-400">setCount</span>(count + <span className="text-[#e99b63]">1</span>){'}'}<span className="text-blue-300">&gt;</span>
                        <br/>
                        {'  '}Count is {'{'}count{'}'}
                        <br/>
                        <span className="text-blue-300">&lt;/button&gt;</span>
                    </pre>
                </div>
              </div>
            </section>

            {/* useEffect */}
            <section id="useeffect" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    <i className='bx bx-sync text-2xl'></i>
                </span>
                <h3 className="text-2xl font-bold text-white">useEffect</h3>
              </div>
              
              <p className="text-gray-400 mb-6 leading-relaxed">
                <code>useEffect</code> handles side effects. Think data fetching, subscriptions, or manually changing the DOM. It runs after every render by default, but you can control it with the dependency array.
              </p>
              
              <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#222] shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#222]">
                    <span className="text-xs font-mono text-gray-500">DataFetcher.jsx</span>
                </div>
                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed">
                        <span className="text-blue-400">useEffect</span>(() =&gt; {'{'}
                        <br/>
                        {'  '}<span className="text-purple-400">const</span> fetchData = <span className="text-purple-400">async</span> () =&gt; {'{'}
                        <br/>
                        {'    '}<span className="text-purple-400">const</span> result = <span className="text-purple-400">await</span> api.<span className="text-blue-400">get</span>(<span className="text-green-400">'/data'</span>);
                        <br/>
                        {'    '}<span className="text-blue-400">setData</span>(result);
                        <br/>
                        {'  }'};
                        <br/><br/>
                        {'  '}fetchData();
                        <br/>
                        {'}'}, <span className="text-yellow-200">[]</span>); <span className="text-gray-500">// Empty array = run once on mount</span>
                    </pre>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <div className="mt-20 mb-20 p-10 rounded-3xl bg-gradient-to-r from-[#1a1a1a] to-[#111] border border-[#333] relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#e99b63] rounded-full blur-[100px] opacity-10"></div>
              
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Mastered the Basics?</h3>
              <p className="mb-8 text-gray-400 max-w-lg mx-auto relative z-10">
                This is just the tip of the iceberg. Download the complete PDF guide with advanced patterns, performance optimization tips, and 5 real-world examples.
              </p>
              <a href={PDF_DOWNLOAD} className="relative z-10 inline-flex items-center gap-3 bg-[#e99b63] text-black px-8 py-4 rounded-full font-bold hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(233,155,99,0.3)]">
                <i className='bx bxs-download text-xl'></i> Download Full PDF Guide
              </a>
            </div>

            {/* References Section */}
            <section id="references" className="mb-8 scroll-mt-28 border-t border-[#222] pt-12">
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <i className='bx bx-library text-[#e99b63]'></i> References & Further Reading
              </h3>
              <ul className="space-y-4">
                <li>
                  <a href="https://react.dev/reference/react" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#222] hover:border-[#e99b63]/50 transition-all">
                    <i className='bx bxl-react text-2xl text-blue-400 group-hover:text-[#e99b63] transition-colors'></i>
                    <div>
                      <span className="block text-white font-medium group-hover:text-[#e99b63] transition-colors">React Official Documentation</span>
                      <span className="text-sm text-gray-500">The authoritative source for all things React Hooks.</span>
                    </div>
                    <i className='bx bx-link-external text-gray-600 ml-auto group-hover:text-white transition-colors'></i>
                  </a>
                </li>
                <li>
                  <a href="https://overreacted.io/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#222] hover:border-[#e99b63]/50 transition-all">
                    <i className='bx bx-book-open text-2xl text-yellow-400 group-hover:text-[#e99b63] transition-colors'></i>
                    <div>
                      <span className="block text-white font-medium group-hover:text-[#e99b63] transition-colors">Overreacted.io</span>
                      <span className="text-sm text-gray-500">Deep dives into React internals by Dan Abramov.</span>
                    </div>
                    <i className='bx bx-link-external text-gray-600 ml-auto group-hover:text-white transition-colors'></i>
                  </a>
                </li>
                <li>
                  <a href="https://usehooks.com/" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 p-4 rounded-xl bg-[#111] border border-[#222] hover:border-[#e99b63]/50 transition-all">
                    <i className='bx bx-code-curly text-2xl text-purple-400 group-hover:text-[#e99b63] transition-colors'></i>
                    <div>
                      <span className="block text-white font-medium group-hover:text-[#e99b63] transition-colors">useHooks.com</span>
                      <span className="text-sm text-gray-500">A collection of modern, server-safe custom React hooks.</span>
                    </div>
                    <i className='bx bx-link-external text-gray-600 ml-auto group-hover:text-white transition-colors'></i>
                  </a>
                </li>
              </ul>
            </section>

          </div>

        </article>

        <footer className="mt-12 pt-8 border-t border-[#222] text-center">
          <p className="text-gray-600 text-sm">© {new Date().getFullYear()} Ankesh Kumar. Crafted for developers.</p>
        </footer>

      </main>
    </div>
  );
}