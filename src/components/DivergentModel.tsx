import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown } from 'lucide-react';

export default function DivergentModel() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-8 bg-sky-50 rounded-xl shadow-inner relative overflow-hidden">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 z-10">Divergent Boundary (Constructive)</h2>
      <p className="text-slate-600 mb-12 max-w-2xl text-center z-10">
        Plates move <strong>apart</strong> from each other. Magma rises from the mantle to create <strong>new crust</strong>. This is a constructive movement!
      </p>

      <div className="relative w-full max-w-4xl h-72 flex items-center justify-center mt-8">
        {/* Mantle / Magma Background */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-orange-600 to-orange-400 rounded-b-lg flex items-end justify-center pb-4">
          <span className="text-white font-bold tracking-widest opacity-80">MANTLE</span>
        </div>

        {/* Rising Magma Animation */}
        <motion.div 
          className="absolute bottom-16 w-40 h-48 bg-gradient-to-t from-orange-500 to-yellow-400 rounded-t-full blur-sm"
          animate={{ 
            height: ["100px", "200px", "100px"],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Solidifying Magma into New Crust */}
        <motion.div 
          className="absolute top-16 w-32 h-16 rounded-t-lg z-15"
          animate={{ 
            backgroundColor: ['#facc15', '#ea580c', '#57534e', '#facc15'], // yellow -> orange -> stone -> yellow
            opacity: [0, 0.8, 1, 0],
            y: [40, 20, 0, 40]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold opacity-80">
            Solidifying...
          </div>
        </motion.div>

        {/* Magma Label */}
        <motion.div 
          className="absolute bottom-32 flex flex-col items-center text-red-900 font-bold z-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowUp className="w-6 h-6 mb-1" />
          <span>Rising Magma</span>
        </motion.div>

        {/* Plate A: Continental Crust (Left) */}
        <motion.div 
          className="absolute left-1/2 top-0 h-32 bg-stone-500 border-4 border-stone-600 rounded-l-lg flex flex-col items-center justify-center z-10 shadow-lg"
          initial={{ width: "45%", x: "-100%" }}
          animate={{ x: "-115%" }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <div className="w-full h-4 bg-green-600 absolute top-0 rounded-tl-sm"></div>
          <span className="text-white font-bold text-lg">Plate A</span>
          <span className="text-stone-200 text-sm font-semibold">Continental Crust</span>
          <div className="flex items-center mt-2 text-white font-bold bg-stone-700 px-3 py-1 rounded-full">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Moving Left
          </div>
        </motion.div>

        {/* Plate B: Sunken Block (Right) */}
        <motion.div 
          className="absolute right-1/2 h-32 bg-stone-500 border-4 border-stone-600 rounded-r-lg flex flex-col items-center justify-center z-10 shadow-lg"
          initial={{ width: "45%", x: "100%", top: "0px" }}
          animate={{ x: "115%", top: "20px" }} // Moves right and drops down
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        >
          <div className="w-full h-4 bg-green-600 absolute top-0 rounded-tr-sm"></div>
          <span className="text-white font-bold text-lg">Plate B</span>
          <span className="text-stone-200 text-sm font-semibold">Sunken Block</span>
          <div className="flex items-center mt-2 text-white font-bold bg-stone-700 px-3 py-1 rounded-full">
            Moving Right
            <ArrowRight className="w-5 h-5 ml-2" />
          </div>
          <motion.div 
            className="absolute -left-6 top-1/2 text-red-600"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-6 h-6" />
          </motion.div>
        </motion.div>

        {/* Rifting Zone Label */}
        <motion.div 
          className="absolute top-4 flex flex-col items-center text-orange-800 font-bold z-30 bg-white/90 px-4 py-2 rounded-full shadow-md border-2 border-orange-200"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-lg">Rifting Zone</span>
          <span className="text-xs text-orange-600">New crust forms here</span>
        </motion.div>
      </div>
    </div>
  );
}
