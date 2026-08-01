import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Masterclasses() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const masterclasses = [
    { id: 1, title: "Art of French Pastry", chef: "Chef Pierre", tag: "Baking", desc: "Master the delicate physics behind perfect croissants and soufflés.", embedId: "ehh-YeIfbFg" },
    { id: 2, title: "Modernist Gastronomy", chef: "Chef Elena", tag: "Molecular", desc: "Explore texture transformation, gels, and liquid nitrogen techniques.", embedId: "4tDVUT3l0zs" },
    { id: 3, title: "Precision Knife Skills", chef: "Chef Marcus", tag: "Basics", desc: "Unlock speed, safety, and uniformity with pro culinary cuts.", embedId: "8VBnaFhOEn8" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight mb-2">Exclusive Studio Catalog</h2>
        <p className="text-sm text-slate-400">Stream professional technical workshops in full fidelity format layout configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {masterclasses.map((course, index) => (
          <motion.div 
            key={course.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            className="bg-white/[0.01] backdrop-blur-md border border-white/[0.06] hover:border-white/10 rounded-2xl p-6 flex flex-col justify-between group transition-colors"
          >
            <div>
              <span className="text-[10px] font-bold text-blue-400 tracking-widest uppercase block mb-3">{course.tag}</span>
              <h3 className="text-xl font-bold mb-1 text-white group-hover:text-blue-400 transition-colors">{course.title}</h3>
              <p className="text-xs text-slate-500 mb-4">Led by {course.chef}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{course.desc}</p>
            </div>
            <button 
              onClick={() => setSelectedVideo(course)}
              className="w-full text-center py-3 rounded-xl bg-white/[0.03] text-white text-xs font-semibold uppercase tracking-wider border border-white/10 hover:bg-white hover:text-slate-900 transition-all duration-300"
            >
              Watch Preview
            </button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedVideo && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div 
              initial={{ scale: 0.97, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }}
              className="bg-slate-900/80 border border-white/10 rounded-3xl max-w-4xl w-full p-6 relative shadow-2xl backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">{selectedVideo.tag} Production</span>
                  <h3 className="text-2xl font-black text-white">{selectedVideo.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedVideo(null)}
                  className="text-slate-400 hover:text-white text-xs font-bold px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 transition-colors"
                >
                  ✕ CLOSE
                </button>
              </div>

              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/5 shadow-2xl bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedVideo.embedId}?autoplay=1`}
                  title="Culinary Canvas Studio Preview"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}