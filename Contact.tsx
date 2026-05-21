import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Phone, Mail, Github, Linkedin, Landmark, ShieldCheck, CheckSquare, Terminal } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; text: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok) {
        setResult({ success: true, text: data.message || "Transmission received! I will signal back shortly." });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.error || "Signal interception error.");
      }
    } catch (err: any) {
      setResult({ success: false, text: err.message || "Failed to transmit message. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 relative overflow-hidden bg-slate-950 px-6 border-t border-slate-900"
    >
      {/* Background neon glows */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-85 h-85 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-85 h-85 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start text-left mb-16" id="contact-title-layout">
          <div className="flex items-center gap-2 mb-3">
            <Mail className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] tracking-[0.3em] font-extrabold uppercase text-cyan-400">04 / TRANSMISSION INTERACTION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans tracking-tight text-white font-black leading-none uppercase">
            ESTABLISH <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">COM SYSTEM CONTACT</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-deck-wrapper">
          
          {/* Diagnostic Contact Details (Left side) */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left space-y-10" id="contact-metadata-block">
            
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-mono text-white font-bold tracking-tight">
                PROMPT DIRECT COMM TUNNELS
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                Whether seeking to collaborate on modern React modules, integrate Gemini AI systems, or coordinate student operations, you can signal my matrix directly.
              </p>
              
              {/* Telemetry card lists */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl backdrop-blur-md hover:border-cyan-500/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-cyan-400">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-slate-500 uppercase font-black tracking-widest block">COMMUNICATION_LINK</span>
                    <a href="mailto:ffdhanush806@gmail.com" className="text-sm font-mono text-slate-100 hover:text-cyan-400 transition-colors block">
                      ffdhanush806@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl backdrop-blur-md hover:border-purple-500/30 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-purple-400">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-slate-500 uppercase font-black tracking-widest block">SECURE_CELLULAR_FREQ</span>
                    <a href="tel:7993790362" className="text-sm font-mono text-slate-100 hover:text-purple-400 transition-colors block">
                      +91 7993790362
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles matrix */}
            <div className="space-y-4">
              <span className="text-[9px] font-mono text-slate-500 uppercase font-black tracking-widest block">MATRIX SOCIALS</span>
              <div className="flex items-center gap-3">
                <a 
                  href="https://github.com/ffdhanush806-stack?tab=repositories" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-4 py-2.5 bg-slate-900/50 hover:bg-slate-900 hover:text-white hover:border-cyan-400 rounded-lg border border-slate-800 text-slate-400 text-xs font-mono tracking-widest font-black flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4 text-slate-35w" />
                  GITHUB
                </a>
                <a 
                  href="https://www.linkedin.com/in/tummala-dhanush-34aba22b7/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-4 py-2.5 bg-slate-900/50 hover:bg-slate-900 hover:text-white hover:border-cyan-400 rounded-lg border border-slate-800 text-slate-400 text-xs font-mono tracking-widest font-black flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-slate-35w" />
                  LINKEDIN
                </a>
              </div>
            </div>

          </div>

          {/* Luxury Glass Contact Form (Right side) */}
          <div className="lg:col-span-7 bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 sm:p-10 backdrop-blur-md text-left relative overflow-hidden flex flex-col justify-between shadow-xl" id="contact-form-glassSlab">
            {/* Top scanning bar effect */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 via-transparent to-transparent pointer-events-none" />

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="flex items-center gap-2 bg-slate-950/60 w-max px-3 py-1 rounded border border-slate-800 text-[9px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                <Terminal className="w-3.5 h-3.5 animate-pulse" />
                <span>COM CHANNEL BUFFER ACTIVE</span>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 font-bold tracking-wider uppercase block">
                  TRANSMITTER NAME
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="EX: CLINTON RICHARD"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-slate-200 font-mono text-xs focus:outline-none transition-colors"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 font-bold tracking-wider uppercase block">
                  SIGNAL EMAIL FREQUENCY
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="EX: CLIENT@QUANTUM.COM"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-slate-200 font-mono text-xs focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 font-bold tracking-wider uppercase block">
                  SIGNAL DATA TRANSMISSION
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  placeholder="FEED CORE DATA TRANSMISSION GRAPH HERE..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400/50 rounded-xl px-4 py-3 text-slate-200 font-mono text-xs focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit triggers */}
              <div className="flex items-center justify-between pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !formData.name || !formData.email || !formData.message}
                  className="px-8 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] disabled:from-slate-900 disabled:to-slate-900 border border-cyan-400/20 disabled:border-slate-800 text-white font-mono text-xs tracking-widest font-black rounded-xl flex items-center justify-center gap-2 group transition-all duration-300 cursor-pointer"
                >
                  {isSubmitting ? "TRANSMITTING..." : "BEAM TRANSMISSION"}
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </form>

            {/* Alert Status overlays */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`mt-6 p-4 rounded-xl border font-mono text-xs text-left flex items-start gap-3 backdrop-blur-md ${
                    result.success
                      ? "bg-green-500/10 border-green-500/30 text-green-400"
                      : "bg-red-500/10 border-red-500/30 text-red-500"
                  }`}
                  id="form-action-alert"
                >
                  <div className="w-5 h-5 rounded-md bg-slate-950 flex items-center justify-center shrink-0 border border-slate-800">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black tracking-widest uppercase block mb-1">
                      {result.success ? "TRANSMISSION SECURE" : "TRANSMISSION RED FAILURE"}
                    </span>
                    <span className="font-sans leading-relaxed block">{result.text}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
