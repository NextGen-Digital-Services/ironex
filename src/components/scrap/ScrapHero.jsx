import { motion } from 'framer-motion';

export default function ScrapHero() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-royal-navy/50 to-obsidian border-b border-gold/5 overflow-hidden angle-clip-bottom">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-headings font-bold text-xs uppercase tracking-widest text-gold mb-3 block">
            Core Verticals — Trading
          </span>
          <h1 className="font-headings text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
            Trusted Ferrous & Non-Ferrous Scrap Trading
          </h1>
          <p className="font-body text-slate text-lg leading-relaxed">
            Operating large-scale material clearance, chemical/refinery sorting yards, and plant demolition metal reclamation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
