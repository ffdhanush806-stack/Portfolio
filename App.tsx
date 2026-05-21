import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ParticleBackground from "./components/ParticleBackground";
import Loader from "./components/Loader";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import AIChatBot from "./components/AIChatBot";
import { Sparkles, Terminal } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative min-h-screen bg-slate-950 text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Dynamic Particle Canvas System */}
      <ParticleBackground />

      <AnimatePresence mode="wait">
        {loading ? (
          <Loader onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="portfolio-body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
            id="root-portfolio-deck"
          >
            {/* Nav Header */}
            <Header />

            {/* Layout Contents */}
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Contact />
            </main>

            {/* Futuristic Universal Footer */}
            <footer className="py-12 bg-slate-950/80 border-t border-slate-900 font-mono text-xs text-slate-500 text-center relative z-20 backdrop-blur-md">
              <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-500" />
                  <span>CRAFTED & SYNCED BY DHANUSH TUMMALA • SECURED PORT 3000</span>
                </div>
                <div>
                  <span>© {new Date().getFullYear()} ALL RIGID MATRIX CONFIGURATIONS COMPRESSED</span>
                </div>
              </div>
            </footer>

            {/* Interactive Hologram AI Assistant in corner */}
            <AIChatBot />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
