import { motion } from 'framer-motion';
import { PencilRuler, Hammer, Calendar, ClipboardCheck } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const workflow = [
  {
    title: "01. Engineering Design",
    desc: "AutoCAD and SolidWorks custom architectural blueprint calculations with compliance structural check certification.",
    icon: PencilRuler,
  },
  {
    title: "02. Core Fabrication",
    desc: "MIG welding, heavy pressing, polyurethane insulation, anti-corrosive marine paint application.",
    icon: Hammer,
  },
  {
    title: "03. Fleet Leasing",
    desc: "Flexible commercial container lease models, dry vans, flat racks, and portable office cabin installations.",
    icon: Calendar,
  },
  {
    title: "04. Quality Maintenance",
    desc: "Annual thickness measurements, rubber gasket replacement, structural repairs, and rust reclamation.",
    icon: ClipboardCheck,
  },
];

export default function CapabilitiesCards() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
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
    <section className="py-20 bg-charcoal/30 border-y border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Execution Stepper"
          title="Fabrication Capabilities"
          subtitle="Our integrated fabrication cycle ensures structural durability from structural blueprinting to long-term lifecycle maintenance."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {workflow.map((flow, idx) => {
            const Icon = flow.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass-card brackets-container rounded p-8 flex flex-col justify-between group hover:border-gold/30 hover:bg-obsidian/60 transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded bg-obsidian border border-gold/10 flex items-center justify-center mb-6 group-hover:border-gold/40 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold-bright" />
                  </div>
                  
                  <h3 className="font-headings text-sm md:text-base font-extrabold text-white uppercase tracking-wider mb-3 group-hover:text-gold transition-colors duration-300">
                    {flow.title}
                  </h3>
                  
                  <p className="font-body text-slate text-xs leading-relaxed">
                    {flow.desc}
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
