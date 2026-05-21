import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Terminal, Code, ArrowRight, Github, Linkedin, Sparkles, Cpu } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const titles = [
    "B.E Student & Engineer.",
    "Full Stack Software Developer.",
    "AI & Tech Enthusiast.",
    "Building Futuristic UX/UI Experiences."
  ];
  const [titleIdx, setTitleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeText = titles[titleIdx];
    let typingSpeed = isDeleting ? 30 : 60;

    if (!isDeleting && charIdx === activeText.length) {
      typingSpeed = 2200; // Hold full text before deleting
      setIsDeleting(true);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }

    const timer = setTimeout(() => {
      setTypedText(
        isDeleting
          ? activeText.substring(0, charIdx - 1)
          : activeText.substring(0, charIdx + 1)
      );
      setCharIdx((prev) => prev + (isDeleting ? -1 : 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, titleIdx]);

  const handleNavToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 px-6"
    >
      {/* Background Neon Glowing Flares */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Futuristic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b08_1px,transparent_1px),linear-gradient(to_bottom,#1e293b08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Intro copy block (Left side) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left" id="hero-transcript">
          
          {/* Cyber Header Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-md mb-6"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-cyan-400 uppercase">
              COGNITIVE INTERFACE LOADED
            </span>
          </motion.div>

          {/* Large Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7.5xl font-sans tracking-tight text-white font-black leading-none uppercase mb-2"
          >
            DHANUSH <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              TUMMALA
            </span>
          </motion.h1>

          {/* Typing Subtitle string */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-1.5 h-12 mb-6"
          >
            <Terminal className="w-5 h-5 text-purple-400 shrink-0" />
            <span className="text-base sm:text-xl font-mono text-slate-300 font-medium">
              {typedText}
              <span className="text-cyan-400 inline-block w-2 bg-cyan-45w h-5 animate-pulse ml-1 font-bold">|</span>
            </span>
          </motion.div>

          {/* Prompt Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-400 text-sm sm:text-base max-w-xl font-sans leading-relaxed mb-10"
          >
            Passionate B.E engineering student specializing in building high-fidelity client portfolios, full-stack systems, and cognitive AI implementations. Crafting immersive user interfaces that connect complex systems.
          </motion.p>

          {/* Glowing Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            id="hero-operations"
          >
            <button
              onClick={() => handleNavToSection("projects")}
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] text-white font-mono text-xs tracking-widest font-bold rounded-xl flex items-center justify-center gap-2 group transition-all duration-300 cursor-pointer"
            >
              PROJECT DEPLOYMENTS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={() => handleNavToSection("contact")}
              className="px-8 py-3.5 bg-slate-900 hover:bg-slate-800/80 text-cyan-400 hover:text-white border border-cyan-500/20 hover:border-cyan-400/50 backdrop-blur-md font-mono text-xs tracking-widest font-bold rounded-xl transition-all duration-300 cursor-pointer"
            >
              TRANSMIT REQUEST
            </button>
          </motion.div>

          {/* Social icons row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-6 mt-12 bg-slate-900/30 px-5 py-3 rounded-full border border-slate-800/50 backdrop-blur-sm self-start"
          >
            <span className="text-[10px] font-mono text-slate-500 uppercase font-black tracking-widest">LINKS:</span>
            <a 
              href="https://github.com/ffdhanush806-stack?tab=repositories" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-white hover:scale-110 transition-all"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/tummala-dhanush-34aba22b7/" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-white hover:scale-110 transition-all"
            >
              <Linkedin className="w-4.5 h-4.5" />
            </a>
          </motion.div>
        </div>

        {/* Astronaut Profile Interactive frame (Right side) */}
        <div className="lg:col-span-5 flex justify-center relative items-center py-6" id="holographic-avatar-deck">
          
          {/* Animated SVG Orbit rings around Avatar to represent 3D rotational mechanics */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none scale-75 sm:scale-100">
            {/* Outer Ring */}
            <motion.div
              className="absolute w-[440px] h-[440px] rounded-full border border-cyan-500/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              id="orbit-cyan-outer"
            />
            {/* Middle Diagonal Ring */}
            <motion.div
              className="absolute w-[400px] h-[220px] rounded-full border border-purple-500/30"
              style={{ transform: "rotateX(60deg) rotateY(30deg)" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              id="orbit-purple-middle"
            />
            {/* Tiny Floating particles orbits */}
            <motion.div
              className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"
              animate={{
                x: [180, 0, -180, 0, 180],
                y: [0, -180, 0, 180, 0],
                z: [0, 50, 0, -50, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]"
              animate={{
                x: [-150, 0, 150, 0, -150],
                y: [0, 150, 0, -150, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Central 3D Floating Glassmorphic Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 },
              scale: { type: "spring", stiffness: 100, damping: 15, delay: 0.3 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative w-72 h-72 sm:w-85 sm:h-85 flex items-center justify-center p-3 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-md shadow-2xl overflow-hidden group"
            id="avatar-photo-frame"
          >
            {/* Hologram Scanner line sweep animation */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#22d3ee] animate-pulse z-10 pointer-events-none" style={{ animationDuration: "3.5s" }} />

            {/* Inner dynamic mesh aura */}
            <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent pointer-events-none" />

            {/* Glowing Corner Accents */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400 rounded-tl" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400 rounded-tr" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400 rounded-bl" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400 rounded-br" />

            {/* Generated Profile Avatar image with fallback */}
            <div className="w-full h-full rounded-xl overflow-hidden relative border border-slate-800 bg-slate-950 flex items-center justify-center z-1 w-full scale-100 group-hover:scale-102 transition-transform duration-500">
              <img
                src="/src/assets/images/dhanush_avatar_1779379317753.png"
                alt="Dhanush Tummala Avatar"
                className="w-full h-full object-cover relative z-1"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay Glass Grid to mimic monitor glass projection */}
              <div className="absolute inset-0 bg-transparent bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(15,23,42,0.4)_100%)] mix-blend-overlay z-2 pointer-events-none" />
            </div>

            {/* Hologram System Metadata panel */}
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 border border-slate-800 py-1.5 px-3 rounded-lg flex items-center justify-between z-10 backdrop-blur-md font-mono text-[9px] text-slate-500">
              <div className="flex items-center gap-1 text-cyan-400 font-bold uppercase animate-pulse">
                <Cpu className="w-3 h-3" />
                <span>IDENT SYSTEM_PASS</span>
              </div>
              <span className="text-right">LOC: 12.9716°N, 80.2408°E</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
