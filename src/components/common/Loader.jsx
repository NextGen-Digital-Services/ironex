import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-obsidian"
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="relative flex flex-col items-center justify-center p-8">
            {/* Spinning industrial gear outline */}
            <motion.div
              className="w-24 h-24 rounded-full border-t-2 border-r-2 border-gold border-solid"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
            
            {/* Inner pulsing gear indicator */}
            <motion.div
              className="absolute w-16 h-16 rounded-full border-b-2 border-l-2 border-ember border-solid"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            />

            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-headings text-2xl font-black text-white tracking-widest uppercase">
                IRONEX
              </h2>
              <p className="font-serif-emphasis italic text-gold text-xs mt-1">
                Steel & Infra LLP
              </p>
            </motion.div>
          </div>
          
          <div className="absolute bottom-10 w-48 h-[1px] bg-charcoal">
            <motion.div
              className="h-full bg-ember"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
