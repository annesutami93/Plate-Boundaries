import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Waves } from 'lucide-react';

export default function OceanicDivergentModel() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 bg-sky-50 rounded-xl shadow-inner relative overflow-hidden">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 z-10">Divergent Boundary (Seabed / Oceanic)</h2>
      <p className="text-slate-600 mb-12 max-w-2xl text-center z-10">
        When oceanic plates move <strong>apart</strong>, magma rises and cools rapidly in the ocean water, forming a <strong>Mid-Ocean Ridge</strong>. This process is called <strong>seafloor spreading</strong>.
      </p>

      <div className="relative w-full max-w-4xl h-72 flex items-center justify-center mt-8">
        {/* Ocean Water Background */}
        <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-blue-400 to-blue-800 rounded-t-lg flex items-start justify-center pt-4 z-0">
          <span className="text-white/70 font-bold tracking-widest flex items-center gap-2"><Waves className="w-5 h-5" /> OCEAN WATER</span>
        </div>

        {/* Mantle / Magma Background */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-orange-600 to-orange-400 rounded-b-lg flex items-end justify-center pb-4 z-0">
          <span className="text-white font-bold tracking-widest opacity-80">MANTLE</span>
        </div>

        {/* Rising Magma Animation */}
        <motion.div 
          className="absolute bottom-16 w-32 h-48 bg-gradient-to-t from-orange-500 to-yellow-400 rounded-t-full blur-sm z-0"
          animate={{ 
            height: ["100px", "180px", "100px"],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Mid-Ocean Ridge (Cooling Magma) */}
        <motion.div 
          className="absolute top-24 w-40 h-20 bg-stone-700 rounded-t-full z-15 flex flex-col items-center justify-start pt-2 border-t-4 border-stone-600 shadow-lg"
          animate={{ 
            backgroundColor: ['#ea580c', '#44403c', '#ea580c'], // orange -> dark stone -> orange
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="text-white/90 text-xs font-bold mt-1 text-center leading-tight">Mid-Ocean<br/>Ridge</span>
        </motion.div>

        {/* Plate A: Oceanic Crust (Left) */}
        <motion.div 
          className="absolute left-1/2 top-24 h-16 bg-stone-800 border-2 border-stone-900 rounded-l-lg flex flex-col items-center justify-center z-10 shadow-lg"
          initial={{ width: "45%", x: "-100%" }}
          animate={{ x: "-110%" }}
          transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <div className="w-full h-2 bg-stone-600 absolute top-0 rounded-tl-sm"></div>
          <span className="text-stone-300 text-sm font-semibold">Oceanic Crust</span>
          <div className="flex items-center mt-1 text-white text-xs font-bold bg-stone-900 px-2 py-1 rounded-full">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Moving Left
          </div>
        </motion.div>

        {/* Plate B: Oceanic Crust (Right) */}
        <motion.div 
          className="absolute right-1/2 top-24 h-16 bg-stone-800 border-2 border-stone-900 rounded-r-lg flex flex-col items-center justify-center z-10 shadow-lg"
          initial={{ width: "45%", x: "100%" }}
          animate={{ x: "110%" }}
          transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <div className="w-full h-2 bg-stone-600 absolute top-0 rounded-tr-sm"></div>
          <span className="text-stone-300 text-sm font-semibold">Oceanic Crust</span>
          <div className="flex items-center mt-1 text-white text-xs font-bold bg-stone-900 px-2 py-1 rounded-full">
            Moving Right
            <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.div>

        {/* Seafloor Spreading Label */}
        <motion.div 
          className="absolute top-12 flex flex-col items-center text-blue-900 font-bold z-30 bg-white/90 px-4 py-2 rounded-full shadow-md border-2 border-blue-200"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-lg">Seafloor Spreading</span>
        </motion.div>
        
        {/* Hydrothermal Vents / Bubbles */}
        <motion.div
          className="absolute top-20 w-2 h-2 bg-white rounded-full opacity-50 z-20"
          animate={{ y: [0, -60], x: [0, -10, 10, -5], opacity: [0.8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.div
          className="absolute top-20 left-[52%] w-3 h-3 bg-white rounded-full opacity-50 z-20"
          animate={{ y: [0, -80], x: [0, 15, -5, 10], opacity: [0.8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
        />
      </div>
    </div>
  );
}
