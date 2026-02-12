
"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[80vh] text-center px-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <span className="px-4 py-1.5 rounded-full border border-glass-border bg-glass text-sm text-blue-200 font-medium backdrop-blur-md mb-6 inline-block">
          AI-Powered Student Advising
        </span>
        
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-[image:var(--gradient-primary)] mb-6 drop-shadow-sm pb-2">
          RudiBot
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Your personal guide to <span className="text-white font-semibold">ASOM</span> and <span className="text-white font-semibold">MAPs</span>. 
          Get instant, accurate answers from our foundational documents.
        </p>

        <div className="flex gap-4 justify-center">
            <button 
                onClick={() => document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-full bg-[image:var(--gradient-primary)] text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all hover:-translate-y-1"
            >
                Start Chatting
            </button>
            <button 
                onClick={() => document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-full border border-glass-border bg-glass text-white font-semibold hover:bg-white/10 transition-all backdrop-blur-md"
            >
                Learn More
            </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10"
      >
        <ArrowDown className="text-slate-500 animate-bounce cursor-pointer" onClick={() => document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' })} />
      </motion.div>
    </div>
  );
}
