import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Box, Home, Shield, Trash2, Wrench, ShieldAlert, ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const featuredItems = [
  {
    id: "cargo",
    title: "Dry Cargo Containers",
    type: "Manufacturing",
    desc: "Premium ISO standard dry cargo storage containers fabricated with high-strength Corten steel.",
    icon: Box,
    link: "/manufacturing",
  },
  {
    id: "cabin",
    title: "Portable Site Offices",
    type: "Manufacturing",
    desc: "Pre-fabricated control cabins and site offices equipped with heavy insulation and electrical layouts.",
    icon: Home,
    link: "/manufacturing",
  },
  {
    id: "bunker",
    title: "Modular Bunker Houses",
    type: "Manufacturing",
    desc: "Robust rig-site accommodations engineered to withstand offshore weather and heavy handling.",
    icon: Shield,
    link: "/manufacturing",
  },
  {
    id: "demolition",
    title: "Industrial Demolition",
    type: "Services",
    desc: "Structured mechanical demolition of factories, chimneys, concrete frames, and metal structures.",
    icon: Trash2,
    link: "/services",
  },
  {
    id: "cleaning",
    title: "Rig & Vessel Cleaning",
    type: "Services",
    desc: "Highly-specialized vessel descaling and deep chemical oil-rig degreasing maintenance operations.",
    icon: ShieldAlert,
    link: "/services",
  },
  {
    id: "crane",
    title: "Heavy Equipment Leasing",
    type: "Services",
    desc: "Long/short-term leasing of industrial cranes, crawlers, and heavy forklifts with certified operators.",
    icon: Wrench,
    link: "/services",
  },
];

export default function ProductsServicesGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Capabilities Grid"
          title="Featured Products & Services"
          subtitle="A quick overview of our standard fabrications and field maintenance services. Engineered to the highest national quality standards."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="glass-card rounded p-8 flex flex-col justify-between group hover:border-gold/30 hover:bg-charcoal/80 transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual marker of the segment type */}
                <div className="absolute top-4 right-4">
                  <span className={`text-[9px] font-headings font-extrabold uppercase tracking-widest px-2 py-0.5 border rounded-full ${
                    item.type === 'Manufacturing' 
                      ? 'text-gold border-gold/20 bg-gold/5' 
                      : 'text-ember border-ember/20 bg-ember/5'
                  }`}>
                    {item.type}
                  </span>
                </div>

                <div>
                  <div className="w-12 h-12 rounded bg-obsidian border border-gold/15 flex items-center justify-center mb-6 group-hover:border-gold transition-colors duration-300">
                    <Icon className="w-5 h-5 text-gold-bright" />
                  </div>

                  <h3 className="font-headings text-lg font-extrabold text-white uppercase tracking-wider mb-3 group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="font-body text-slate text-xs leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <Link
                  to={item.link}
                  className="font-headings font-bold text-[10px] tracking-wider uppercase text-gold hover:text-white flex items-center gap-1.5 transition-colors duration-300 mt-4 border-t border-gold/5 pt-4 group-hover:border-gold/20"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform duration-300" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View all options */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
          <Link to="/manufacturing">
            <Button variant="secondary" className="text-xs">
              View All Products
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="primary" className="text-xs">
              Enquire About Services
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
