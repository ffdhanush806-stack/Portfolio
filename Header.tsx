import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Menu, X, Terminal, Radio } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section tracker for active navigation states
      const sections = ["hero", "about", "skills", "projects", "contact"];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "INIT", id: "hero" },
    { label: "PROFILE", id: "about" },
    { label: "COGNITION", id: "skills" },
    { label: "ARCHIVES", id: "projects" },
    { label: "TRANSMIT", id: "contact" }
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 bg-slate-950/70 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "py-6 bg-transparent"
        }`}
        id="navbar-system"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Name */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
            id="brand-logo-trigger"
          >
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center overflow-hidden">
              <motion.div
                className="absolute inset-[1px] bg-slate-950 rounded-[7px] flex items-center justify-center font-mono font-black text-xs text-cyan-400 group-hover:text-purple-400 transition-colors"
                whileHover={{ rotate: 90 }}
              >
                D
              </motion.div>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-mono text-sm font-black tracking-[0.25em] text-white group-hover:text-cyan-400 transition-colors">
                DHANUSH.T
              </span>
              <span className="text-[8px] font-mono font-semibold text-slate-500 tracking-wider">
                SW_DEV_V3.8
              </span>
            </div>
          </button>

          {/* Desktop Nav Actions */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/5 rounded-full p-1 backdrop-blur-md">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-mono tracking-widest font-semibold transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? "text-cyan-400"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    className="absolute inset-0 bg-blue-500/10 border border-cyan-500/30 rounded-full -z-10"
                    layoutId="navbarActiveIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Status Indicator */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800/80 px-3 py-1 rounded-full text-[10px] font-mono">
              <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
              <span className="text-slate-400">QUANTUM LINK:</span>
              <span className="text-cyan-400 font-bold tracking-wider animate-pulse">ACTIVE</span>
            </div>
          </div>

          {/* Mobile Navigator Action Button */}
          <div className="flex items-center md:hidden gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-all focus:outline-none"
              id="mobile-nav-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Drawer panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[68px] left-0 w-full z-30 bg-slate-950/95 backdrop-blur-2xl border-b border-white/5 px-6 py-8 md:hidden flex flex-col gap-4 font-mono shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
            id="mobile-navigation-drawer"
          >
            <div className="flex items-center gap-2 mb-4 text-xs text-slate-500">
              <Terminal className="w-4 h-4 text-cyan-500" />
              <span className="tracking-wider">CORE_COMM_DRAWER_OPENED</span>
            </div>

            <div className="flex flex-col gap-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full py-3 px-5 rounded-lg border text-left text-xs tracking-widest font-bold transition-all ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-cyan-500/40 text-cyan-400"
                      : "bg-slate-900/40 border-slate-800/80 text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-between items-center bg-slate-900/60 p-4 rounded-lg border border-slate-800/80">
              <span className="text-[10px] text-slate-400">STATUS MONITOR</span>
              <span className="text-[10px] text-cyan-400 animate-pulse font-bold">LINK LIVE</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
