import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  
  const links = [
    { path: '/', label: 'Home' },
    { path: '/masterclasses', label: 'Masterclasses' },
    { path: '/register', label: 'Portal Access' }
  ];

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 h-20 border-b border-white/[0.06] bg-[#030712]/60 backdrop-blur-xl z-50 flex items-center px-8 justify-between"
    >
      <Link to="/" className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
        CULINARY CANVAS
      </Link>
      
      <div className="flex gap-1 bg-white/[0.02] border border-white/[0.05] p-1 rounded-full backdrop-blur-md">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.path} 
              to={link.path} 
              className="relative px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 rounded-full text-slate-300 hover:text-white"
            >
              {isActive && (
                <motion.span 
                  layoutId="activeNavTab"
                  className="absolute inset-0 bg-white/[0.07] border border-white/10 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}