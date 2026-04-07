import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function TransformModel() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 bg-sky-50 rounded-xl shadow-inner relative overflow-hidden">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 z-10">Transform Boundary (Conservative)</h2>
      <p className="text-slate-600 mb-12 max-w-2xl text-center z-10">
        Plates slide <strong>past</strong> each other horizontally. Crust is neither created nor destroyed. This is a conservative movement, often causing <strong>earthquakes</strong>!
      </p>

      <div className="relative w-full max-w-3xl h-80 flex flex-col items-center justify-center mt-4">
        
        {/* Top Plate */}
        <motion.div 
          className="w-4/5 h-32 bg-stone-400 border-4 border-stone-500 rounded-t-lg flex items-center justify-center z-10 shadow-md relative overflow-hidden"
          animate={{ 
            x: ["-10%", "10%", "-10%"],
            y: [0, 1, -1, 0, 1, -1, 0] // Slight shaking
          }}
          transition={{ 
            x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 0.5, repeat: Infinity, ease: "linear" }
          }}
        >
          {/* Surface pattern */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-600 to-transparent bg-[length:20px_20px]"></div>
          
          {/* Horizontal Offset Feature (e.g., a road or river) - Top Half */}
          <div className="absolute left-1/2 w-8 h-full bg-blue-400/80 border-x-2 border-blue-500/50"></div>

          <div className="flex flex-col items-center z-10">
            <span className="text-stone-800 font-black text-xl tracking-wider bg-white/50 px-2 rounded">PLATE A</span>
            <div className="flex items-center mt-2 text-stone-900 font-bold bg-white/80 px-4 py-1 rounded-full shadow-sm">
              Moving Right
              <ArrowRight className="w-5 h-5 ml-2" />
            </div>
          </div>
        </motion.div>

        {/* Fault Trace */}
        <div className="w-4/5 h-6 bg-stone-800 flex items-center justify-center z-20 shadow-inner relative overflow-hidden border-y-2 border-stone-900">
          <motion.div 
            className="absolute inset-0 bg-red-500/30"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
          <span className="text-white text-xs font-bold tracking-widest z-10 drop-shadow-md">FAULT TRACE</span>
        </div>

        {/* Bottom Plate */}
        <motion.div 
          className="w-4/5 h-32 bg-stone-500 border-4 border-stone-600 rounded-b-lg flex items-center justify-center z-10 shadow-md relative overflow-hidden"
          animate={{ 
            x: ["10%", "-10%", "10%"],
            y: [0, -1, 1, 0, -1, 1, 0] // Slight shaking
          }}
          transition={{ 
            x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 0.5, repeat: Infinity, ease: "linear" }
          }}
        >
          {/* Surface pattern */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-800 to-transparent bg-[length:20px_20px]"></div>

          {/* Horizontal Offset Feature (e.g., a road or river) - Bottom Half */}
          <div className="absolute left-1/2 w-8 h-full bg-blue-400/80 border-x-2 border-blue-500/50"></div>

          <div className="flex flex-col items-center z-10">
            <div className="flex items-center mb-2 text-white font-bold bg-stone-800/80 px-4 py-1 rounded-full shadow-sm">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Moving Left
            </div>
            <span className="text-white font-black text-xl tracking-wider bg-stone-900/50 px-2 rounded">PLATE B</span>
          </div>
        </motion.div>

        {/* Earthquake Label */}
        <motion.div 
          className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center text-red-600 font-black z-30 bg-white px-4 py-2 rounded-xl shadow-xl border-2 border-red-200"
          animate={{ scale: [1, 1.1, 1], rotate: [-2, 2, -2] }}
          transition={{ duration: 0.3, repeat: Infinity }}
        >
          <span className="text-lg">EARTHQUAKE!</span>
          <span className="text-xs text-red-500">Energy Released</span>
        </motion.div>

        {/* Horizontal Offset Label */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center text-blue-800 font-bold z-30 bg-blue-100/90 px-3 py-2 rounded-lg shadow-md border border-blue-300">
          <span className="text-sm">Horizontal Offset</span>
          <span className="text-xs font-normal text-blue-700 text-center max-w-[120px]">River/Feature is split apart</span>
        </div>

      </div>
    </div>
  );
}
