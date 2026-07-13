import { motion } from 'framer-motion';
import { Compass, Hammer, Database, Settings } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

const icons = [Compass, Hammer, Database, Settings];

export default function ScrapCategories() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Sourced Materials"
          title="Scrap Categories"
          subtitle="We purchase, sort, process, and trade metallic scrap grades conforming to national smelting alloy demands."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteContent.scrapCategories.map((cat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card brackets-container rounded-lg p-8 flex gap-6 items-start group hover:border-gold/30 hover:bg-charcoal/80 transition-all duration-300 relative overflow-hidden"
              >
                {/* Accent Icon indicator */}
                <div className="w-14 h-14 rounded bg-obsidian border border-gold/10 flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                  <Icon className="w-6 h-6 text-gold group-hover:text-gold-bright transition-colors" />
                </div>
                
                <div className="flex-grow">
                  <h3 className="font-headings text-lg font-extrabold text-white uppercase tracking-wider mb-2 group-hover:text-gold transition-colors duration-300">
                    {cat.title}
                  </h3>
                  
                  <p className="font-body text-slate text-xs md:text-sm leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
