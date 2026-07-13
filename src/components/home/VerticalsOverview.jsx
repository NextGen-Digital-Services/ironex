import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Factory, Wrench, RefreshCw, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

const iconMap = {
  Factory: Factory,
  Wrench: Wrench,
  RefreshCw: RefreshCw,
};

export default function VerticalsOverview() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.8, 0.25, 1] },
    },
  };

  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Core Operations"
          title="Diversified Industrial Leadership"
          subtitle="Three distinct business segments, engineered under one unified banner, delivering structural power and circular economic progress across India."
        />

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteContent.verticals.map((vert) => {
            const IconComponent = iconMap[vert.icon] || Factory;
            return (
              <motion.div
                key={vert.id}
                variants={cardVariants}
                className="glass-card brackets-container rounded-lg p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Accent Corner Line overlays for visual interest */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold/5 to-transparent pointer-events-none transition-opacity duration-300 opacity-50 group-hover:opacity-100" />
                
                <div>
                  {/* Icon Wrapper */}
                  <div className="w-16 h-16 rounded bg-gradient-to-tr from-charcoal to-royal-navy border border-gold/20 flex items-center justify-center mb-8 relative group-hover:border-gold/50 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-gold group-hover:text-gold-bright transition-colors duration-300" />
                    
                    {/* Tiny pulsing indicator on active vertical icon */}
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-ember border border-obsidian" />
                  </div>

                  {/* Title */}
                  <h3 className="font-headings text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-4 group-hover:text-gold transition-colors duration-300">
                    {vert.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-slate text-sm leading-relaxed mb-8">
                    {vert.description}
                  </p>
                </div>

                {/* Read More Link */}
                <Link
                  to={vert.link}
                  className="font-headings font-bold text-xs tracking-wider uppercase text-gold hover:text-white flex items-center gap-1.5 pt-4 border-t border-gold/10 group-hover:border-gold/30 transition-all duration-300 mt-auto"
                >
                  Explore Segment 
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
