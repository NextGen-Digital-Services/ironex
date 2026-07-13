import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import { siteContent } from '../../data/siteContent';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 1.2,
        ease: "easeInOut",
      },
    },
  };

  // Generate floating steel plates for industrial motif parallax effect
  const floatingItems = Array.from({ length: 6 });

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-royal-navy via-obsidian to-obsidian overflow-hidden angle-clip-bottom pb-24 md:pb-36 pt-16">
      
      {/* Dynamic Animated background shapes */}
      <div className="absolute inset-0 z-0">
        {/* Floating parallax plates */}
        {floatingItems.map((_, idx) => (
          <motion.div
            key={idx}
            className="absolute rounded bg-gradient-to-tr from-gold/5 to-transparent border border-gold/10 pointer-events-none"
            style={{
              width: `${(idx + 1) * 80}px`,
              height: `${(idx + 1) * 45}px`,
              top: `${15 + idx * 12}%`,
              left: `${10 + (idx * 15) % 80}%`,
              transform: 'rotate(-15deg)',
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [-15, -12, -15],
            }}
            transition={{
              duration: 6 + idx * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-royal-navy/30 blur-[150px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 md:px-8 z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center max-w-5xl mx-auto"
        >
          {/* Eyebrow tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-charcoal border border-gold/20 mb-6 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-ember animate-pulse"></span>
            <span className="font-headings font-bold text-[10px] md:text-xs uppercase tracking-widest text-gold-bright">
              Engineering Strength Since {siteContent.company.foundingYear}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-headings text-4xl sm:text-6xl md:text-8xl font-black text-white uppercase tracking-tight leading-[0.95]"
          >
            Forging <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-gold-bright">Industrial</span> <br />
            Excellence.
          </motion.h1>

          {/* Gold separator line */}
          <motion.div
            variants={lineVariants}
            className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent w-48 my-8"
          />

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="font-body text-slate text-lg md:text-2xl max-w-3xl leading-relaxed mb-10"
          >
            {siteContent.company.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto">
                Get a Quote <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto">
                Explore Capabilities
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="font-headings text-[10px] tracking-widest uppercase text-slate mb-1">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-5 h-5 text-gold-bright" />
        </motion.div>
      </div>
    </section>
  );
}
