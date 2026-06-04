'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ["a +2 student.", "a 2026 graduate.", "a tech enthusiast.", "a web developer."];

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => { clearInterval(ticker) };
  }, [text, isDeleting, loopNum, typingSpeed]);

  const tick = () => {
    let i = loopNum % words.length;
    let fullText = words[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prevSpeed => prevSpeed / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(2000); // Pause before deleting
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150); // Reset typing speed
    } else if (!isDeleting && updatedText !== fullText) {
       setTypingSpeed(150);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white font-sans selection:bg-purple-500/30">
      
      {/* Background Elements */}
      <div className="fixed inset-0 bg-grid z-0 opacity-20 pointer-events-none"></div>
      <div className="fixed top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[120px] opacity-50 animate-float pointer-events-none z-0"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[120px] opacity-50 animate-float delay-300 pointer-events-none z-0"></div>

      {/* Main Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-6 min-h-screen">
        <div className="max-w-5xl w-full text-center space-y-8">
          <div className="space-y-6 opacity-0 animate-fade-up">
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4 text-sm font-medium tracking-wide text-zinc-300">
              Welcome to my digital space
            </div>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-zinc-200 to-zinc-600 pb-2">
              Jithin Das
            </h1>
            <div className="h-12 md:h-16 mt-6">
              <p className="text-3xl md:text-5xl font-light text-zinc-400">
                I am <span className="font-medium text-white">{text}</span>
                <span className="animate-pulse text-purple-500">|</span>
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16 opacity-0 animate-fade-up delay-200">
            <a 
              href="#about" 
              className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform duration-300 w-full sm:w-auto shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
            >
              Explore My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-white font-semibold hover:bg-white/10 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </main>

      {/* About & Skills Section */}
      <section id="about" className="py-32 px-6 relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-3xl">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 opacity-0 animate-fade-up">
            <h2 className="text-5xl font-bold tracking-tight">About Me</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
            <p className="text-xl text-zinc-400 leading-relaxed">
              Hi! I'm <span className="text-white font-medium">Jithin Das K.</span> I'm currently a +2 student, 
              graduating in 2026. I have a profound passion for technology, modern web design, and building 
              seamless digital experiences.
            </p>
            <p className="text-xl text-zinc-400 leading-relaxed">
              When I'm not studying, I'm exploring new frameworks, refining my design skills, and working on 
              projects that push my boundaries as a developer.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 opacity-0 animate-fade-up delay-200">
            {[
              { title: "Frontend", desc: "React, Next.js, Tailwind" },
              { title: "Design", desc: "Figma, UI/UX, Animations" },
              { title: "Backend", desc: "Node.js, APIs" },
              { title: "Tools", desc: "Git, VS Code, Vercel" }
            ].map((skill, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group cursor-default">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">{skill.title}</h3>
                <p className="text-sm text-zinc-500">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative z-10 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center space-y-12 opacity-0 animate-fade-up delay-100">
          <div className="space-y-4">
            <h2 className="text-5xl font-bold tracking-tight">Let's Connect</h2>
            <p className="text-xl text-zinc-400">
              I'm currently looking for new opportunities and collaborations. My inbox is always open.
            </p>
          </div>
          
          <div className="p-1 rounded-2xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 inline-block">
            <div className="px-12 py-16 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10">
              <a 
                href="mailto:hello@jithindas.com" 
                className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400 hover:to-white transition-all duration-300 block"
              >
                hello@jithindas.com
              </a>
              <p className="mt-8 text-zinc-500 uppercase tracking-widest text-sm font-semibold">
                Drop me an email
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 text-center text-zinc-600 relative z-10 border-t border-white/5 bg-black">
        <p className="text-sm font-medium tracking-wide">
          &copy; {new Date().getFullYear()} Jithin Das. Built with Next.js & Tailwind.
        </p>
      </footer>
    </div>
  );
}
