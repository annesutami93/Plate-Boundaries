import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowDownRight } from 'lucide-react';

export default function ConvergentModel() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 bg-sky-50 rounded-xl shadow-inner relative overflow-hidden">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 z-10">Convergent Boundary (Destructive)</h2>
      <p className="text-slate-600 mb-8 max-w-2xl text-center z-10">
        Plates <strong>collide</strong>. The <strong>denser plate</strong> is forced <strong>under</strong> the less dense plate into the mantle. This process is called <strong>subduction</strong> and often creates volcanoes and trenches.
      </p>

      <div className="relative w-full max-w-4xl h-80 flex items-center justify-center mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
        {/* Sky/Background */}
        <div className="absolute top-0 w-full h-1/2 bg-sky-100 z-0"></div>

        {/* Mantle */}
        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-orange-600 to-orange-400 z-0 flex items-end justify-center pb-2">
          <span className="text-white font-bold tracking-widest opacity-80">MANTLE</span>
        </div>

        {/* Subducting Plate (Denser) - Right side moving left and down */}
        <motion.div 
          className="absolute right-[-10%] top-32 w-[60%] h-24 bg-stone-700 border-t-4 border-stone-800 z-10 flex flex-col items-center justify-start pt-2 shadow-lg origin-top-left"
          animate={{ 
            x: ["0%", "-15%"], 
            y: [0, 40],
            rotate: [0, -12] 
          }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <span className="text-white font-bold text-lg">Denser Lithosphere</span>
          <div className="flex items-center mt-1 text-white text-xs font-bold bg-stone-900 px-3 py-1 rounded-full">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Subducting
            <ArrowDownRight className="w-4 h-4 ml-1" />
          </div>
        </motion.div>

        {/* Melting/Magma from subduction */}
        <motion.div
          className="absolute left-[42%] bottom-12 w-12 h-32 bg-gradient-to-t from-yellow-400 to-orange-500 blur-md rounded-full z-15"
          animate={{ opacity: [0.2, 0.9, 0.2], y: [10, -30, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Top Plate (Less Dense) - Left side */}
        <motion.div 
          className="absolute left-[-5%] top-20 w-[55%] h-40 bg-stone-400 border-r-4 border-b-4 border-stone-500 z-20 rounded-br-[40px] shadow-[10px_10px_15px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center"
          animate={{ x: ["-2%", "2%"] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          {/* Mountains */}
          <div className="absolute -top-6 right-12 w-16 h-16 bg-stone-400 rotate-45 rounded-sm"></div>
          <div className="absolute -top-10 right-24 w-20 h-20 bg-stone-400 rotate-45 rounded-sm"></div>
          <div className="absolute -top-4 right-36 w-12 h-12 bg-stone-400 rotate-45 rounded-sm"></div>
          
          {/* Volcano Eruption */}
          <motion.div 
            className="absolute -top-20 right-24 w-10 h-20 bg-gradient-to-t from-orange-500 to-transparent blur-sm z-10"
            animate={{ opacity: [0.3, 1, 0.3], height: ["40px", "90px", "40px"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <span className="text-stone-900 font-bold text-lg z-20 bg-white/60 px-3 py-1 rounded mt-8">Less Dense Lithosphere</span>
          <div className="flex items-center mt-2 text-stone-900 text-xs font-bold bg-white/80 px-3 py-1 rounded-full z-20">
            Moving Right
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.div>

        {/* Labels */}
        <div className="absolute left-[48%] top-24 -translate-x-1/2 flex flex-col items-center z-30">
          <span className="text-red-700 font-black text-xs bg-white/90 px-3 py-1 rounded-full shadow-md border border-red-200">TRENCH</span>
        </div>

        <div className="absolute left-[38%] bottom-28 flex flex-col items-center z-30">
          <span className="text-orange-900 font-bold text-xs bg-white/80 px-2 py-1 rounded shadow-sm">Magma Plume</span>
        </div>

        <div className="absolute right-[20%] bottom-12 flex flex-col items-center z-30">
          <span className="text-white font-bold text-sm bg-stone-800/80 px-3 py-1 rounded-full shadow-md border border-stone-600">Subduction Zone</span>
        </div>

      </div>
    </div>
  );
}
