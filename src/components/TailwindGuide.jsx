import React, { useEffect } from "react";

// === CONFIG ===
const AUTHOR_IMG = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80";
const PDF_DOWNLOAD = "#"; 

export default function TailwindGuide() {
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
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-[#06b6d4] opacity-[0.05] rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-[#e99b63] opacity-[0.05] rounded-full blur-[120px] pointer-events-none"></div>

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
            <a href="#why" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">Why Tailwind?</a>
            <a href="#utility" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">Utilities</a>
            <a href="#responsive" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">Responsive</a>
            <a href="#customization" className="text-sm font-medium text-gray-400 hover:text-[#e99b63] transition-colors">Config</a>
            <a href={PDF_DOWNLOAD} className="inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full border border-[#e99b63] text-[#e99b63] hover:bg-[#e99b63] hover:text-black transition-all">
              <i className='bx bxs-file-pdf text-lg'></i> Cheatsheet
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative border-b border-[#222]">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <img src={AUTHOR_IMG} alt="avatar" className="w-10 h-10 rounded-full object-cover border border-[#333]" />
              <div>
                <div className="text-sm font-bold text-gray-200">Ankesh Kumar</div>
                <div className="text-xs text-[#e99b63]">Published: Sep 28, 2024</div>
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Mastering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Tailwind CSS</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed mb-8 border-l-2 border-cyan-500 pl-6">
              Rapidly build modern websites without ever leaving your HTML. A utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup.
            </p>
            <a href="#read" className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-bold bg-white text-black hover:bg-cyan-400 transition-all">
              Start Building <i className='bx bx-down-arrow-alt text-xl'></i>
            </a>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="rounded-3xl p-1 bg-gradient-to-br from-[#333] to-black">
                <div className="rounded-[1.3rem] p-8 bg-[#111] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="flex items-center gap-4 relative z-10 mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-[#1a1a1a] border border-[#333] flex items-center justify-center text-cyan-400">
                        <i className='bx bxl-tailwind-css text-4xl animate-pulse'></i>
                        </div>
                        <div>
                        <div className="text-xl font-bold text-white">Modern UI</div>
                        <div className="text-sm text-gray-500">Utility-First Architecture</div>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 w-full bg-[#222] rounded-full overflow-hidden">
                            <div className="h-full w-3/4 bg-cyan-500"></div>
                        </div>
                        <div className="h-2 w-2/3 bg-[#222] rounded-full"></div>
                        <div className="h-2 w-1/2 bg-[#222] rounded-full"></div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto px-6 py-16" id="read">
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-3 hidden lg:block sticky top-24 self-start">
            <div className="p-6 rounded-2xl border border-[#222] bg-[#111]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">On this page</h3>
              <nav className="flex flex-col gap-1 text-sm border-l border-[#333]">
                {['Why Tailwind?', 'Utility Classes', 'Responsive Design', 'Customization'].map((item, i) => (
                  <a key={i} href={`#${item.split(' ')[0].toLowerCase()}`} className="block py-2 pl-4 text-gray-400 hover:text-cyan-400 hover:border-l hover:border-cyan-400 -ml-[1px] transition-all">{item}</a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <section id="why" className="mb-16 scroll-mt-28">
              <h2 className="text-3xl font-bold mb-6 text-white">Why Tailwind?</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Traditional CSS requires you to write custom styles in a separate file. Tailwind provides low-level utility classes like <code>flex</code>, <code>pt-4</code>, and <code>text-center</code> that let you build completely custom designs without leaving your HTML.
              </p>
            </section>

            <section id="utility" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-cyan-900/30 text-cyan-400 border border-cyan-500/20"><i className='bx bx-layer text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">The Utility-First Workflow</h3>
              </div>
              <p className="text-gray-400 mb-6">Instead of inventing class names like <code>.sidebar-inner-wrapper</code>, you simply apply the styles you need.</p>
              
              <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#222] shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#222]">
                    <span className="text-xs font-mono text-gray-500">CardComponent.jsx</span>
                </div>
                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed">
                        <span className="text-blue-300">&lt;div</span> <span className="text-purple-300">className</span>="<span className="text-cyan-300">p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg flex items-center space-x-4</span>"<span className="text-blue-300">&gt;</span>
                        <br/>
                        {'  '}<span className="text-blue-300">&lt;div</span> <span className="text-purple-300">className</span>="<span className="text-cyan-300">shrink-0</span>"<span className="text-blue-300">&gt;</span>
                        <br/>
                        {'    '}<span className="text-blue-300">&lt;img</span> <span className="text-purple-300">className</span>="<span className="text-cyan-300">h-12 w-12</span>" <span className="text-purple-300">src</span>="..." <span className="text-blue-300">/&gt;</span>
                        <br/>
                        {'  '}<span className="text-blue-300">&lt;/div&gt;</span>
                        <br/>
                        {'  '}<span className="text-blue-300">&lt;div&gt;</span>
                        <br/>
                        {'    '}<span className="text-blue-300">&lt;div</span> <span className="text-purple-300">className</span>="<span className="text-cyan-300">text-xl font-medium text-black</span>"<span className="text-blue-300">&gt;</span>ChitChat<span className="text-blue-300">&lt;/div&gt;</span>
                        <br/>
                        {'    '}<span className="text-blue-300">&lt;p</span> <span className="text-purple-300">className</span>="<span className="text-cyan-300">text-slate-500</span>"<span className="text-blue-300">&gt;</span>You have a new message!<span className="text-blue-300">&lt;/p&gt;</span>
                        <br/>
                        {'  '}<span className="text-blue-300">&lt;/div&gt;</span>
                        <br/>
                        <span className="text-blue-300">&lt;/div&gt;</span>
                    </pre>
                </div>
              </div>
            </section>

            <section id="responsive" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-purple-900/30 text-purple-400 border border-purple-500/20"><i className='bx bx-mobile-alt text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">Responsive Design</h3>
              </div>
              <p className="text-gray-400 mb-6">
                Tailwind uses a mobile-first breakpoint system. Prefix any utility with <code>md:</code>, <code>lg:</code>, or <code>xl:</code> to apply it at specific screen sizes.
              </p>
              <div className="bg-[#111] p-4 rounded-lg border-l-4 border-purple-500 text-gray-300 text-sm font-mono">
                &lt;div className="<span className="text-white">w-16</span> <span className="text-purple-400">md:w-32</span> <span className="text-pink-400">lg:w-48</span>"&gt;
              </div>
            </section>

            {/* Added Customization Section */}
            <section id="customization" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-green-900/30 text-green-400 border border-green-500/20"><i className='bx bx-slider-alt text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">Customization</h3>
              </div>
              <p className="text-gray-400 mb-6">
                Need your own colors or fonts? The <code>tailwind.config.js</code> file lets you extend the default theme to match your brand perfectly.
              </p>
              <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#222] shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#222]">
                    <span className="text-xs font-mono text-gray-500">tailwind.config.js</span>
                </div>
                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed text-gray-300">
                        module.exports = {'{'}<br/>
                        {'  '}theme: {'{'}<br/>
                        {'    '}extend: {'{'}<br/>
                        {'      '}colors: {'{'}<br/>
                        {'        '}<span className="text-cyan-400">'brand-orange'</span>: <span className="text-green-400">'#e99b63'</span>,<br/>
                        {'      '}{'}'}<br/>
                        {'    '}{'}'}<br/>
                        {'  '}{'}'}<br/>
                        {'}'}
                    </pre>
                </div>
              </div>
            </section>

            <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-[#1a1a1a] to-[#111] border border-[#333] relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500 rounded-full blur-[100px] opacity-10"></div>
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Ready to style faster?</h3>
              <a href="#" className="relative z-10 inline-flex items-center gap-3 bg-cyan-500 text-black px-8 py-4 rounded-full font-bold hover:bg-white transition-all">
                <i className='bx bxs-download text-xl'></i> Download CSS Cheatsheet
              </a>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}