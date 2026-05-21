import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Layers, Bookmark, Database, Sparkles, Binary } from "lucide-react";
import { SKILLS } from "../data";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Language" | "Web Technology" | "Tools & Design">("All");

  const categories = [
    { label: "ALL UNITS", value: "All" },
    { label: "LANGUAGES", value: "Language" },
    { label: "WEB TECH", value: "Web Technology" },
    { label: "TOOLS & ART", value: "Tools & Design" }
  ];

  const filteredSkills = activeCategory === "All"
    ? SKILLS
    : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section 
      id="skills" 
      className="py-24 relative overflow-hidden bg-slate-950 px-6 border-t border-slate-900"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start text-left mb-16" id="skills-title-stack">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold uppercase text-cyan-400">02 / KNOWLEDGE RETRIEVAL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans tracking-tight text-white font-black leading-none uppercase">
            TECHNICAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">COGNITION MATRIX</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Categories Tab selectors */}
        <div className="flex flex-wrap items-center gap-2 mb-12 bg-slate-900/40 p-1.5 border border-slate-800/80 rounded-2xl w-full sm:w-max backdrop-blur-md" id="skills-selector-row">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value as any)}
              className={`px-5 py-2.5 rounded-xl font-mono text-xs font-semibold tracking-widest transition-all cursor-pointer ${
                activeCategory === cat.value
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Animated Holographic Cards Matrix Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          layout
          id="skills-bento-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                whileHover={{ y: -5, scale: 1.01 }}
                className="group relative bg-slate-900/30 border border-slate-800/80 hover:border-cyan-500/40 rounded-xl p-6 backdrop-blur-md flex flex-col justify-between text-left h-48 transition-all duration-300"
              >
                {/* Visual Glass highlights */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-cyan-500/5 via-transparent to-transparent pointer-events-none" />

                {/* Card Title Content */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono tracking-widest text-slate-500 font-bold uppercase">
                      {skill.category}
                    </span>
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {skill.level}%
                    </span>
                  </div>

                  <h3 className="text-lg font-mono text-white font-extrabold group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  
                  <p className="text-xs text-slate-400 font-sans leading-relaxed group-hover:text-slate-300 transition-colors">
                    {skill.description}
                  </p>
                </div>

                {/* Level Gauge Loading bar */}
                <div className="mt-4 space-y-1.5 w-full">
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden flex items-center relative">
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Corners details */}
                <div className="absolute bottom-2 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="font-mono text-[8px] text-cyan-400 tracking-widest uppercase">MODULE CORE OK</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Creative footer panel simulating active diagnostic processes */}
        <div className="mt-12 bg-slate-900/20 py-4 px-6 rounded-xl border border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] text-slate-500">
          <div className="flex items-center gap-2">
            <Binary className="w-4 h-4 text-purple-400" />
            <span>KINETIC INTERACTION PROTOCOL: MATRIX RESIZING ADAPTIVE</span>
          </div>
          <span>TOTAL COMPILATIONS: {SKILLS.length} UNITS ENGAGED</span>
        </div>

      </div>
    </section>
  );
}
