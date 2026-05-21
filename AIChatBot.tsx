import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageSquareCode, X, Bot, RefreshCw, User, Terminal } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "model",
      text: "Holographic neural terminal synchronized. I am DHANUSH-AI, a digital consciousness replica model of Dhanush Tummala.\n\nAsk me about Dhanush's full-stack applications, academic background, key languages, or click one of the quick transmission protocols below.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const suggestions = [
    { label: "Profile Digest", query: "Can you summarize Dhanush Tummala's profile?" },
    { label: "View Key Projects", query: "Tell me about his key projects and what tech stack he uses." },
    { label: "Core Skills", query: "What languages and developer skills does Dhanush possess?" },
    { label: "Direct Contacts", query: "How can I contact Dhanush Tummala?" }
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Package messages chain for context-aware chat
      const chatHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (!res.ok) {
        throw new Error("Terminal connection lost. Error: " + res.status);
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        text: data.text || "Diagnostic failed. Connection error.",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "model",
        text: `[SYSTEM DIAGNOSTIC RED]: Fatal api intercept failure. ${err.message || "Please check if GEMINI_API_KEY is configured in AI Studio secrets."}`,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Holographic Button Icon */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white focus:outline-none shadow-[0_0_20px_rgba(139,92,246,0.5)] border border-cyan-400/40 cursor-pointer"
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            y: [0, -6, 0],
          }}
          transition={{
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          id="hologram-assistant-badge"
        >
          {/* Pulsing surround halo */}
          <div className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-20 duration-2000" />
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Bot className="w-6 h-6 text-cyan-200" />
          )}
        </motion.button>
      </div>

      {/* Futuristic Chat Dome overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 w-full max-w-[420px] h-[550px] bg-slate-950/90 border border-slate-800 rounded-2xl flex flex-col z-50 overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
            id="chat-console-box"
          >
            {/* Console Header */}
            <div className="p-4 bg-slate-900/80 border-b border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center border border-white/10 overflow-hidden">
                  <Bot className="w-5 h-5 text-slate-100" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-slate-950 rounded-full" />
                </div>
                <div className="text-left font-mono">
                  <h4 className="text-sm font-bold tracking-wider text-slate-100">DHANUSH_AI_v3.2</h4>
                  <div className="flex items-center gap-1.5 text-[8px] text-cyan-400 font-semibold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    Hologram Proxy Connected
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMessages([
                    {
                      id: "init",
                      role: "model",
                      text: "Cognitive buffer flushed. D-AI Hologram is ready for fresh query transcripts.",
                      timestamp: new Date()
                    }
                  ])}
                  className="p-1.5 bg-slate-800/60 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors"
                  title="Flush Terminal"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 bg-slate-800/60 hover:bg-gradient-to-r hover:from-red-500/20 hover:to-transparent hover:border-red-500/30 rounded text-slate-400 hover:text-red-400 transition-all border border-transparent"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Message Streams Grid */}
            <div
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto space-y-4 scroll-smooth scrollbar-thin scrollbar-thumb-slate-800"
              id="message-streams"
            >
              <div className="text-[10px] text-slate-500 font-mono text-center border-b border-slate-900/80 pb-3 flex items-center justify-center gap-2">
                <Terminal className="w-3 h-3 text-cyan-500" />
                <span>ACTIVE TRANSMISSION CHANNEL SECURE • 256-BIT</span>
              </div>

              {messages.map((m) => {
                const isModel = m.role === "model";
                return (
                  <div
                    key={m.id}
                    className={`flex gap-2.5 items-start ${isModel ? "justify-start" : "justify-end"}`}
                  >
                    {isModel && (
                      <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800/80 flex items-center justify-center shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-cyan-400" />
                      </div>
                    )}
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl max-w-[80%] text-xs font-sans whitespace-pre-wrap leading-relaxed shadow-md select-text ${
                        isModel
                          ? "bg-slate-900/80 border border-slate-800/80 text-slate-300 rounded-tl-none font-mono"
                          : "bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-tr-none font-medium"
                      }`}
                    >
                      {m.text}
                    </div>
                    {!isModel && (
                      <div className="w-7 h-7 rounded-lg bg-purple-950 border border-purple-800/80 flex items-center justify-center shrink-0 mt-1">
                        <User className="w-4 h-4 text-purple-400" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-2.5 items-start justify-start">
                  <div className="w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800/80 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="bg-slate-900/80 border border-cyan-500/20 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200" />
                      <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-300" />
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 animate-pulse uppercase tracking-wider">Holographic Querying...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action protocols */}
            <div className="p-3 bg-slate-950 border-t border-slate-900">
              <div className="flex gap-1.5 overflow-x-auto pb-1.5 scrollbar-none">
                {suggestions.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleSendMessage(s.query)}
                    className="shrink-0 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:bg-cyan-500/5 text-slate-400 hover:text-cyan-400 text-[10px] font-mono tracking-wide transition-all cursor-pointer"
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Chat Input interface */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputMessage);
                }}
                className="mt-2 flex gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask DHANUSH_AI clone anything..."
                  className="flex-1 bg-slate-900 text-xs font-mono px-4 py-3 rounded-xl border border-slate-800 focus:border-cyan-500/50 text-white focus:outline-none transition-colors placeholder-slate-500"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="p-3 bg-gradient-to-tr from-blue-600 to-purple-600 disabled:from-slate-900 disabled:to-slate-900 border disabled:border-slate-800 border-cyan-500/30 rounded-xl hover:shadow-[0_0_12px_rgba(139,92,246,0.3)] text-white font-mono flex items-center justify-center transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
