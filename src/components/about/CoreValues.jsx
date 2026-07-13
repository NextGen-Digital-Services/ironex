import { motion } from 'framer-motion';
import { ShieldCheck, Award, Leaf, Scale, Users } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

const icons = [ShieldCheck, Award, Leaf, Scale, Users];

export default function CoreValues() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-charcoal/30 border-y border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Our Driving Code"
          title="Core Values"
          subtitle="The governing principles behind our project estimations, structural calculations, and safety standards."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteContent.values.map((val, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-card rounded-lg p-6 flex flex-col justify-between group hover:border-gold/30 hover:bg-obsidian/70 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual glow on hover */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div>
                  <div className="w-10 h-10 rounded bg-obsidian border border-gold/10 flex items-center justify-center mb-6 group-hover:border-gold/40 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold-bright" />
                  </div>
                  
                  <h3 className="font-headings text-base font-extrabold text-white uppercase tracking-wider mb-2 group-hover:text-gold transition-colors duration-300">
                    {val.title}
                  </h3>
                  
                  <p className="font-body text-slate text-xs leading-relaxed">
                    {val.desc}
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
