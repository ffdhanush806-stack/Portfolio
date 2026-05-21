import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, CheckCircle, ShieldAlert } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    "BOOTSTAPPING QUANTUM CORES...",
    "SYNCHRONIZING GRAVITY MATRICES...",
    "COMPILED CYBERNETIC DESIGNS...",
    "NESTING COGNITIVE EXPERIENCES...",
    "INITIALIZATION COMPLETE"
  ];

  useEffect(() => {
    // Progress increment timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);
        
        // Dynamically increment the steps based on progress values
        if (next < 25) setActiveStep(0);
        else if (next < 50) setActiveStep(1);
        else if (next < 75) setActiveStep(2);
        else if (next < 95) setActiveStep(3);
        else setActiveStep(4);

        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50 text-white font-mono p-4"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      id="custom-main-loader"
    >
      <div className="max-w-md w-full flex flex-col items-center" id="loader-content-block">
        {/* Futuristic glowing spin logo */}
        <motion.div 
          className="relative w-28 h-28 flex items-center justify-center mb-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        >
          {/* Inner particle orbit */}
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/40 animate-pulse" />
          {/* Outer glowing orbital rings */}
          <div className="absolute inset-2 rounded-full border border-purple-500/60 shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-ping duration-2000" />
          <div className="absolute inset-4 rounded-full border-2 border-t-blue-500 border-r-transparent border-b-purple-500 border-l-transparent" />
          
          <Cpu className="w-10 h-10 text-cyan-400" />
        </motion.div>

        {/* Console loading panel */}
        <div className="w-full bg-slate-900/60 border border-slate-800/80 rounded-lg p-6 backdrop-blur-md shadow-2xl relative overflow-hidden mb-4">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-blue-500" />
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] text-cyan-500 tracking-widest font-bold">SYSTEM BOOT SEQUENCE</span>
            <span className="text-purple-400 font-mono font-semibold text-xs">{progress}%</span>
          </div>

          <div className="space-y-2 text-left mb-6 min-h-[90px]">
            {steps.map((step, idx) => (
              <div 
                key={step} 
                className={`text-xs flex items-center gap-2 transition-opacity duration-300 ${
                  idx < activeStep 
                    ? "text-cyan-400 opacity-60" 
                    : idx === activeStep 
                    ? "text-purple-400 font-bold" 
                    : "text-slate-600 opacity-30"
                }`}
              >
                {idx < activeStep ? (
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                ) : idx === activeStep ? (
                  <motion.span 
                    className="w-1.5 h-1.5 rounded-full bg-purple-500"
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                )}
                <span className="tracking-wide">{step}</span>
              </div>
            ))}
          </div>

          {/* Glowing loading track */}
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
              style={{ width: `${progress}%` }}
              layout
            />
          </div>
        </div>

        <div className="text-[9px] text-slate-500 font-sans tracking-tight text-center">
          COGNITIVE INTERFACE AGENT LOADED • PORT 3000 CONTEXT
        </div>
      </div>
    </motion.div>
  );
}
