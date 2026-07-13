import { motion } from 'framer-motion';
import { Trash2, ShieldAlert, Layers, Anchor, Activity, Truck } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

const iconMap = {
  Trash2: Trash2,
  ShieldAlert: ShieldAlert,
  Layers: Layers,
  Anchor: Anchor,
  Activity: Activity,
  Truck: Truck,
};

export default function ServiceCard() {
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
      transition: { duration: 0.6, ease: [0.25, 0.8, 0.25, 1] },
    },
  };

  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Scope of Services"
          title="Field Maintenance & Logistics"
          subtitle="Our teams operate with strict safety clearances, certified equipment load tests, and fully insured liability shields."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {siteContent.services.map((service) => {
            const Icon = iconMap[service.icon] || ShieldAlert;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                className="glass-card brackets-container rounded-lg p-8 flex flex-col justify-between group hover:border-gold/30 hover:bg-charcoal/80 transition-all duration-300 relative overflow-hidden"
              >
                {/* Glow effects on hover */}
                <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />

                <div>
                  <div className="w-12 h-12 rounded bg-obsidian border border-gold/10 flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold-bright" />
                  </div>

                  <h3 className="font-headings text-lg font-extrabold text-white uppercase tracking-wider mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.name}
                  </h3>

                  <p className="font-body text-slate text-xs leading-relaxed">
                    {service.desc}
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
