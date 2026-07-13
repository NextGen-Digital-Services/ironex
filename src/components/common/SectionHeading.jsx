import { motion } from 'framer-motion';

export default function SectionHeading({ tagline, title, subtitle, align = 'center', className = '' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${alignClass} ${className}`}>
      {tagline && (
        <motion.span
          className="font-serif-emphasis italic text-gold text-lg md:text-xl mb-3 block"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {tagline}
        </motion.span>
      )}
      
      <motion.h2
        className="font-headings text-3xl md:text-5xl font-extrabold text-white tracking-tight uppercase max-w-4xl relative pb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
        <span className={`absolute bottom-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent w-36 ${align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'}`}></span>
      </motion.h2>

      {subtitle && (
        <motion.p
          className="mt-6 font-body text-slate text-base md:text-lg max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
