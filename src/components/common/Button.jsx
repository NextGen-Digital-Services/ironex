import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', onClick, className = '', type = 'button', href }) {
  const baseStyle = "relative inline-flex items-center justify-center px-8 py-3.5 font-headings font-bold text-sm tracking-wider uppercase overflow-hidden transition-all duration-300 rounded-sm cursor-pointer";
  
  const variants = {
    primary: "bg-ember text-white shadow-[0_0_15px_rgba(230,57,70,0.3)] hover:shadow-[0_0_25px_rgba(230,57,70,0.6)] hover:bg-opacity-90 border border-ember",
    secondary: "border border-gold/40 text-gold hover:border-gold hover:text-white hover:bg-gold/10 bg-transparent",
    gold: "bg-gold text-obsidian font-extrabold hover:bg-gold-bright hover:shadow-[0_0_20px_rgba(244,196,48,0.4)] border border-gold",
  };

  const Component = href ? motion.a : motion.button;
  const targetProps = href ? { href } : { onClick, type };

  return (
    <Component
      className={`${baseStyle} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...targetProps}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Component>
  );
}
