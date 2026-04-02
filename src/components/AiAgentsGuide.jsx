import React, { useEffect } from "react";

// === CONFIG ===
const AUTHOR_IMG = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80";

export default function AiAgentsGuide() {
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
    <div className="min-h-screen bg-black text-white antialiased font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Background Ambience */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-purple-600 opacity-[0.05] rounded-full blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900 opacity-[0.08] rounded-full blur-[120px] pointer-events-none"></div>

      {/* NAVBAR */}
      <nav className="w-full border-b border-[#222] bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 group cursor-pointer no-underline">
                <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center group-hover:bg-purple-500 transition-colors">
                    <i className='bx bx-chevron-left text-xl text-white'></i>
                </div>
                <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">Back to Portfolio</span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {/* LINK CORRECTION: Pointing to actual section IDs */}
            <a href="#from" className="text-sm font-medium text-gray-400 hover:text-purple-400 transition-colors">Definition</a>
            <a href="#architecture" className="text-sm font-medium text-gray-400 hover:text-purple-400 transition-colors">Architecture</a>
            <a href="#tools" className="text-sm font-medium text-gray-400 hover:text-purple-400 transition-colors">Tools</a>
            <a href="#future" className="text-sm font-medium text-gray-400 hover:text-purple-400 transition-colors">Future</a>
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
                <div className="text-xs text-purple-400">Published: Nov 05, 2024</div>
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              AI Agents: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">The Next Frontier</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl leading-relaxed mb-8 border-l-2 border-purple-500 pl-6">
              Moving beyond simple chatbots. Understanding how autonomous agents perceive, reason, and act to solve complex problems without human intervention.
            </p>
            <div className="flex gap-4">
               <span className="px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-xs font-mono">LLMs</span>
               <span className="px-4 py-2 rounded-full bg-pink-900/30 border border-pink-500/30 text-pink-300 text-xs font-mono">AutoGPT</span>
               <span className="px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 text-xs font-mono">LangChain</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="rounded-3xl p-1 bg-gradient-to-br from-[#333] to-black">
                <div className="rounded-[1.3rem] p-8 bg-[#111] relative overflow-hidden group min-h-[300px] flex items-center justify-center">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-600 rounded-full blur-[60px] opacity-30 animate-pulse"></div>
                    <div className="relative z-10 text-center">
                        <i className='bx bx-bot text-6xl text-purple-400 mb-4'></i>
                        <h3 className="text-2xl font-bold text-white">Autonomous</h3>
                        <p className="text-gray-500 text-sm">Goal-Oriented Behavior</p>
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
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Structure</h3>
              <nav className="flex flex-col gap-1 text-sm border-l border-[#333]">
                {['From Chat to Action', 'The Architecture', 'Tools & Memory', 'The Future'].map((item, i) => (
                  <a key={i} href={`#${item.split(' ')[0].toLowerCase()}`} className="block py-2 pl-4 text-gray-400 hover:text-purple-400 hover:border-l hover:border-purple-400 -ml-[1px] transition-all">{item}</a>
                ))}
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <section id="from" className="mb-16 scroll-mt-28">
              <h2 className="text-3xl font-bold mb-6 text-white">From Chat to Action</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Traditional LLMs (like ChatGPT) are passive. You ask, they answer. <strong>Agents</strong> are active. You give them a goal (e.g., "Plan a trip to Tokyo"), and they figure out the steps, search the web, book tickets, and report back.
              </p>
            </section>

            <section id="architecture" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-purple-900/30 text-purple-400 border border-purple-500/20"><i className='bx bx-network-chart text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">The Agent Loop</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="p-6 rounded-xl bg-[#111] border border-[#222] text-center">
                      <i className='bx bx-show text-3xl text-blue-400 mb-2'></i>
                      <h4 className="font-bold text-white">Perception</h4>
                      <p className="text-xs text-gray-500 mt-2">Reading environment, inputs, and API responses.</p>
                  </div>
                  <div className="p-6 rounded-xl bg-[#111] border border-[#222] text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-purple-500/5"></div>
                      <i className='bx bx-brain text-3xl text-purple-400 mb-2'></i>
                      <h4 className="font-bold text-white">Brain (LLM)</h4>
                      <p className="text-xs text-gray-500 mt-2">Reasoning, planning, and decision making.</p>
                  </div>
                  <div className="p-6 rounded-xl bg-[#111] border border-[#222] text-center">
                      <i className='bx bx-rocket text-3xl text-pink-400 mb-2'></i>
                      <h4 className="font-bold text-white">Action</h4>
                      <p className="text-xs text-gray-500 mt-2">Using tools, searching web, executing code.</p>
                  </div>
              </div>

              <div className="bg-[#0a0a0a] rounded-xl overflow-hidden border border-[#222] shadow-2xl">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#222]">
                    <span className="text-xs font-mono text-gray-500">AgentLogic.py</span>
                </div>
                <div className="p-6 overflow-x-auto">
                    <pre className="text-sm font-mono leading-relaxed">
                        <span className="text-purple-400">while</span> goal_not_met:<br/>
                        {'  '}observation = env.read()<br/>
                        {'  '}thought = llm.reason(observation, memory)<br/>
                        {'  '}action = llm.decide_action(thought)<br/>
                        {'  '}<br/>
                        {'  '}<span className="text-gray-500"># Execute tool (e.g. Google Search)</span><br/>
                        {'  '}result = tools.execute(action)<br/>
                        {'  '}memory.add(observation, action, result)
                    </pre>
                </div>
              </div>
            </section>

            {/* Added Tools Section to match Navigation */}
            <section id="tools" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-pink-900/30 text-pink-400 border border-pink-500/20"><i className='bx bx-wrench text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">Tools & Memory</h3>
              </div>
              <p className="text-gray-400 mb-6">
                An LLM is isolated. To be an agent, it needs <strong>Tools</strong> (Calculators, Search APIs, Database access) and <strong>Memory</strong> (Vector Databases) to recall past interactions and maintain context over long tasks.
              </p>
            </section>

            {/* Added Future Section to match Navigation */}
            <section id="future" className="mb-16 scroll-mt-28">
              <div className="flex items-center gap-3 mb-6">
                <span className="p-2 rounded-lg bg-blue-900/30 text-blue-400 border border-blue-500/20"><i className='bx bx-planet text-2xl'></i></span>
                <h3 className="text-2xl font-bold text-white">The Future</h3>
              </div>
              <p className="text-gray-400 mb-6">
                We are moving towards multi-agent systems where specialized agents (Coder, Designer, Manager) collaborate to build entire software products from a single prompt.
              </p>
            </section>

            <div className="mt-20 p-10 rounded-3xl bg-gradient-to-r from-[#1a1a1a] to-[#111] border border-[#333] relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 rounded-full blur-[100px] opacity-10"></div>
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Building your own Agent?</h3>
              <p className="mb-8 text-gray-400 relative z-10">Check out frameworks like LangChain and AutoGPT to get started.</p>
              <a href="#" className="relative z-10 inline-flex items-center gap-3 bg-purple-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-purple-900 transition-all">
                Explore LangChain Docs
              </a>
            </div>
          </div>
        </article>
      </main>
    </div>
  );
}