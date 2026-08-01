import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const CoupleDetails: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 relative pt-4 sm:pt-8 pb-12 sm:pb-16">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-brand-lavender/10 to-transparent rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="flex flex-col gap-10 sm:gap-16 relative z-10">
        
        {/* Bride Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <div className="mb-2 flex flex-col items-center">
            <span className="text-brand-plum uppercase tracking-[0.4em] text-[10px] font-bold mb-3 block">The Bride</span>
            <h3 className="text-5xl sm:text-6xl font-names text-stone-800 mb-3 drop-shadow-sm">Hasara</h3>
            <p className="text-stone-500/90 font-serif italic text-base sm:text-lg mb-1">Beloved Daughter of Mr. & Mrs. Samarathunga</p>
            <p className="text-stone-400 font-sans text-[10px] uppercase tracking-wider">(E.A. Samarathunga & M.A. Ramani Mallika)</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="relative mx-auto w-64 sm:w-80 h-96 sm:h-[28rem] shrink-0 my-8"
        >
          <div className="w-full h-full p-2 bg-white rounded-t-full rounded-b-[2.5rem] shadow-[0_20px_50px_rgba(176,137,104,0.15)] relative z-10 border border-brand-lavender/20">
            <div className="w-full h-full rounded-t-full rounded-b-3xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-brand-plum/10 mix-blend-multiply pointer-events-none group-hover:opacity-0 transition-opacity duration-1000 z-10" />
              <img
                src="/3.jpg"
                alt="Couple"
                className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
              />
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-brand-lavender/10 blur-[40px] rounded-full -z-10" />
        </motion.div>

        <div className="flex justify-center -my-2 sm:-my-4 relative z-20">
          <Heart className="w-6 h-6 text-brand-plum/60 fill-brand-lavender/20" />
        </div>

        {/* Groom Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-center"
        >
          <div className="mb-2 flex flex-col items-center">
            <span className="text-brand-plum uppercase tracking-[0.4em] text-[10px] font-bold mb-3 block">The Groom</span>
            <h3 className="text-5xl sm:text-6xl font-names text-stone-800 mb-3 drop-shadow-sm">Chinthaka</h3>
            <p className="text-stone-500/90 font-serif italic text-base sm:text-lg mb-1">Beloved Son of Mr. & Mrs. Somarathna</p>
            <p className="text-stone-400 font-sans text-[10px] uppercase tracking-wider">(J.R. Somarathna (late) & S.M. Herath Manike)</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
