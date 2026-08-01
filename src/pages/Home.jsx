import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
// Import the image asset. Update the path if you saved it elsewhere!
import heroBg from '../assets/hero-bg.jpg.jfif';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative min-h-[75vh] flex items-center rounded-3xl overflow-hidden border border-white/[0.06] bg-[#070b14]"
    >
      {/* 1. Premium Visual Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transition-transform duration-700 hover:scale-105"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* 2. Asymmetric Cinematic Gradient Overlay */}
      {/* This darkens the left side heavily for text scannability while blending beautifully into the dark application theme */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/90 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent z-10" />

      {/* 3. Typography Content Layout Layer */}
      <div className="relative z-20 max-w-2xl pl-8 pr-6 md:pl-16 py-16 text-left">
        <motion.span 
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="inline-flex px-4 py-1.5 mb-6 text-[10px] font-bold tyranny tracking-widest uppercase rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 backdrop-blur-md"
        >
          Cinema-Grade Culinary Streaming
        </motion.span>
        
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-white mb-6 drop-shadow-md"
        >
          Master the Fine Art <br />
          <span className="bg-gradient-to-r from-blue-400 via-slate-200 to-white bg-clip-text text-transparent">
            of Visual Feasts
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-sm sm:text-md text-slate-300 leading-relaxed mb-10 max-w-lg drop-shadow"
        >
          Where culinary art meets technical precision. Go behind the line with detailed production schemas, expert techniques, and elite visual execution blueprints.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <Link 
            to="/masterclasses" 
            className="px-8 py-4 bg-white text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition-all hover:bg-slate-200 shadow-xl shadow-black/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore Masterclasses
          </Link>
          <Link 
            to="/register" 
            className="px-8 py-4 bg-slate-950/60 text-white border border-white/10 font-bold rounded-xl text-xs uppercase tracking-wider backdrop-blur-md transition-all hover:bg-white/[0.08] hover:-translate-y-0.5 active:translate-y-0"
          >
            Join Database Ledger
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}