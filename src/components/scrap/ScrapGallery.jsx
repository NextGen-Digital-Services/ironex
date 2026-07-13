import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';

const items = [
  { title: "Heavy Melting Steel", desc: "HMS 1 & 2 structural steel scrap blocks." },
  { title: "Refinery Tube Bundles", desc: "Chemical grade heat exchanger bundles." },
  { title: "Copper Busbars", desc: "High-purity decommissioned power plant bars." },
  { title: "Machinery Blocks", desc: "Smelting-ready cast iron engine units." },
];

export default function ScrapGallery() {
  return (
    <section className="py-20 bg-charcoal/30 border-t border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Visual Showcase"
          title="Yard Operations Gallery"
          subtitle="A glimpse into our processing yards where materials are sheared, segregated, and compressed."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              className="glass-card rounded overflow-hidden group border border-gold/10 hover:border-gold/30 transition-all duration-300 relative aspect-[4/3] flex flex-col justify-end p-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Image visual background placeholder */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent z-10 transition-opacity duration-300 group-hover:via-obsidian/60" />
              <div className="absolute inset-0 bg-royal-navy/20 pointer-events-none group-hover:scale-105 transition-transform duration-500" />
              
              {/* Tech details */}
              <div className="relative z-20">
                <span className="font-headings font-extrabold text-[10px] tracking-wider uppercase text-gold block mb-1">
                  Metal Grade
                </span>
                <h4 className="font-headings text-sm md:text-base font-black text-white uppercase tracking-tight mb-1 group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
                <p className="font-body text-[10px] text-slate">
                  {item.desc}
                </p>
              </div>

              {/* Decorative brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold/20 group-hover:border-gold/50 transition-colors" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-gold/20 group-hover:border-gold/50 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
