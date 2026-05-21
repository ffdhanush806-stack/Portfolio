import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FolderGit2, Github, ExternalLink, Cpu, Sparkles, X, ChevronRight, Activity } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section 
      id="projects" 
      className="py-24 relative overflow-hidden bg-slate-950 px-6 border-t border-slate-900"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-16" id="projects-header-stack">
          <div className="flex items-center gap-2 mb-3">
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold uppercase text-cyan-400">03 / ACTIVE DEPLOYMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans tracking-tight text-white font-black leading-none uppercase">
            PROJECT <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">ARCHIVE VAULT</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mt-4" />
        </div>

        {/* Projects cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-vault-grid">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/50 rounded-2xl overflow-hidden backdrop-blur-md flex flex-col justify-between h-112 cursor-pointer transition-all duration-400 shadow-xl"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Banner deck */}
              <div className="relative h-48 overflow-hidden bg-slate-950/80 border-b border-slate-800/80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-all duration-500 relative z-1"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual mesh overlay */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-2 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-2" />

                {/* Left Floating Category tag */}
                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 backdrop-blur-md text-[9px] font-mono text-cyan-400 tracking-wider font-extrabold uppercase">
                  {project.category}
                </div>

                {/* Right Floating Quick Metric telemetry */}
                <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-800/40 backdrop-blur-md text-[8px] font-mono text-cyan-300 font-black uppercase flex items-center gap-1">
                  <Activity className="w-3 h-3 text-cyan-400 animate-pulse" />
                  {project.metrics.value}
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left relative">
                {/* Side ambient focus lines */}
                <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-purple-500/3 via-transparent to-transparent pointer-events-none" />

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono font-bold text-slate-500">VAULT_NODE_0{project.id}</span>
                    <span className="text-purple-500">/</span>
                    <span className="text-[9px] font-mono font-extrabold text-cyan-400">ACTIVE</span>
                  </div>

                  <h3 className="text-lg font-mono font-extrabold text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech specifications bar */}
                <div className="mt-4">
                  <div className="flex flex-wrap gap-1.5 overflow-hidden max-h-12">
                    {project.tech.map((term) => (
                      <span 
                        key={term} 
                        className="px-2.5 py-1 bg-slate-950/60 border border-slate-800 rounded-md text-[9px] font-mono text-slate-400 font-semibold uppercase shrink-0"
                      >
                        {term}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Operations Tray */}
              <div className="px-6 py-4 bg-slate-950/40 border-t border-slate-905 flex items-center justify-between pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                <span className="text-[9px] font-mono text-cyan-400 flex items-center gap-1 group-hover:underline">
                  EXAMINE SCHEMATICS
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
                
                <div className="flex items-center gap-3 relative z-10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-slate-900 border border-slate-800/80 hover:border-cyan-400/40 text-slate-400 hover:text-cyan-400 hover:scale-105 transition-all text-xs"
                    title="Source Deployment"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={project.live}
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 hover:shadow-[0_0_10px_rgba(139,92,246,0.3)] text-white hover:scale-105 transition-all text-[10px] font-mono tracking-widest font-extrabold flex items-center gap-1"
                    title="Observe Live Node"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    LIVE
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Holographic Details Modal layer */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md pointer-events-auto"
              onClick={() => setSelectedProject(null)}
              id="projects-schematics-modal-deck"
            >
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="max-w-2xl w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button top edge */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Banner Thumbnail */}
                <div className="h-56 relative bg-slate-950 border-b border-slate-800/80">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover relative z-1"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-2" />
                  
                  <div className="absolute bottom-4 left-6 z-10 text-left">
                    <span className="px-2.5 py-1 bg-cyan-950/80 border border-cyan-800/60 rounded text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-black">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-mono text-white font-black uppercase mt-1">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Content body descriptors */}
                <div className="p-6 sm:p-8 space-y-6 text-left">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">DEPLOYMENT DESCRIPTOR</span>
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Telemetry Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl font-mono text-xs">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase font-black block">SYSTEM PROPERTY</span>
                      <span className="text-slate-300 mt-1 block">{selectedProject.metrics.label}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase font-black block">REALTIME RATING</span>
                      <span className="text-cyan-400 mt-1 block font-black">{selectedProject.metrics.value}</span>
                    </div>
                  </div>

                  {/* Tech stack terms block */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest">RECOGNIZED MODULE LIBRARIES</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((term) => (
                        <span 
                          key={term} 
                          className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 font-semibold"
                        >
                          {term}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Button row */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-900">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3 bg-slate-900 hover:bg-slate-80s border border-slate-800 text-slate-100 font-mono text-xs tracking-widest font-black rounded-xl flex items-center justify-center gap-2 select-all cursor-pointer transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GITHUB REPOSITORY
                    </a>
                    <a
                      href={selectedProject.live}
                      className="flex-1 py-3 bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-white font-mono text-xs tracking-widest font-black rounded-xl flex items-center justify-center gap-2 hover:shadow-[0_0_12px_rgba(139,92,246,0.3)] cursor-pointer transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      OBSERVE LIVE DECOY_NODE
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
