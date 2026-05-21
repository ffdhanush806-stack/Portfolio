import { motion } from "motion/react";
import { User, GraduationCap, Award, Brain, Rocket, Cpu } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-cyan-400" />,
      title: "ACADEMIC PROFILE",
      subtitle: "B.E Student",
      detail: "Currently pursuing a Bachelor of Engineering with a major focus on system architectures, computational logic, and algorithmic optimizations."
    },
    {
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      title: "COGNITIVE STRENGTH",
      subtitle: "Problem Solver",
      detail: "A quick-thinking critical strategist dedicated to debugging complex technical anomalies and structuring clean modular codebases."
    },
    {
      icon: <Rocket className="w-5 h-5 text-blue-400" />,
      title: "FUTURE DIRECTIVE",
      subtitle: "AI Integrations",
      detail: "Obsessed with creating cloud interfaces that communicate directly with modern Large Language Models to shape tomorrow's AI utilities."
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden bg-slate-950 px-6 border-t border-slate-900"
    >
      {/* Background flare accents */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-85 h-85 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto align-middle relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-16" id="about-heading-stack">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold uppercase text-cyan-400">01 / BRAND IDENTIFICATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans tracking-tight text-white font-black leading-none uppercase">
            WHO IS <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">DHANUSH TUMMALA?</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Bento Grid Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Detailed Description Column (Left Glassmorphic Slab) */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-10 backdrop-blur-md flex flex-col justify-between relative overflow-hidden text-left shadow-xl" id="about-brand-slab">
            {/* Top scanning nodes */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/10 via-transparent to-transparent pointer-events-none" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3 bg-slate-950/60 w-max px-4 py-1.5 border border-slate-800 rounded-lg text-[10px] font-mono text-cyan-400 tracking-wide font-black">
                <Cpu className="w-3.5 h-3.5 animate-spin duration-3000" />
                STATUS: ENERGETIC STUDENT & SW_ENGINEER
              </div>

              <h3 className="text-xl sm:text-2xl font-mono text-white font-bold leading-tight">
                Crafting polished, cinema-grade digital ecosystems.
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                <p>
                  As a passionate engineering student, I do not just write lines of code. I design and build highly optimized, interactive digital layers that feel alive. I focus on merging modern web frameworks like <span className="text-white font-semibold">React & Node.js</span> with emergent artificial intelligence modules.
                </p>
                <p>
                  My developer methodology focuses on high performance, elegant typography, and stunning fluid animation blocks. I treat user interface designs as functional art, using glassmorphic panels and dark space grids to give applications a sleek, premium Apple-meets-Tesla look.
                </p>
                <p>
                  By adapting swiftly to new tools and applying strict problem-solving standards, I am currently preparing to take on real enterprise software developer constraints, delivering memorable layouts worldwide.
                </p>
              </div>
            </div>

            {/* Simulated terminal lines */}
            <div className="mt-12 bg-slate-950/60 p-4 border border-slate-800/80 rounded-xl font-mono text-[10px] text-slate-500 flex flex-col gap-2 relative">
              <span className="text-[8px] text-cyan-400 uppercase font-black tracking-widest absolute top-2 right-4">[ACTIVE LOG]</span>
              <span>&gt; dhanush.tummala.getAcademiaStatus();</span>
              <span className="text-cyan-200">&gt;&gt; Bachelor of Engineering • Status: Active & Aspiring</span>
              <span>&gt; dhanush.tummala.getInterests();</span>
              <span className="text-purple-300">&gt;&gt; ["Web Development", "Generative AI", "Human-Computer Interaction"]</span>
            </div>
          </div>

          {/* Quick Descriptor cards Column (Right Stack) */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="about-nodes-stack">
            {cards.map((card, idx) => (
              <motion.div
                key={card.title}
                whileHover={{ x: 6, y: -2 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/60 rounded-xl p-6 backdrop-blur-md text-left relative overflow-hidden transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold">NODE_0{idx + 1}</span>
                    <span className="text-purple-500 font-mono text-[9px] font-bold">/</span>
                    <span className="font-mono text-[10px] tracking-wider text-slate-200 font-black">{card.title}</span>
                  </div>
                  <h4 className="text-sm font-sans font-black text-white">{card.subtitle}</h4>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed pt-1">{card.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
