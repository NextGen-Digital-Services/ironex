import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 relative z-10">
      <motion.div
        className="glass-card brackets-container rounded-lg p-10 md:p-16 max-w-lg w-full flex flex-col items-center border border-gold/15"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ShieldAlert className="w-16 h-16 text-ember mb-6 animate-pulse" />
        
        <h1 className="font-headings text-4xl font-black text-white uppercase tracking-tight mb-2">
          404 Error
        </h1>
        
        <h2 className="font-headings text-sm md:text-base font-extrabold text-gold uppercase tracking-wider mb-6">
          Resource Decommissioned
        </h2>
        
        <p className="font-body text-slate text-xs md:text-sm leading-relaxed mb-8">
          The structural pathway you requested does not exist or has been relocated during site maintenance.
        </p>

        <Link to="/">
          <Button variant="primary" className="text-xs">
            <ArrowLeft className="w-4 h-4 mr-2" /> Return to Safety (Home)
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
