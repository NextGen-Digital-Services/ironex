import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import AnimatedCounter from '../common/AnimatedCounter';
import Button from '../common/Button';
import { siteContent } from '../../data/siteContent';

export default function WhoWeAre() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 bg-royal-navy/20 border-y border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Steel Brackets & Experience Badge */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <motion.div
              className="relative w-full max-w-[420px] aspect-[4/5] bg-charcoal/80 border border-gold/10 p-2 rounded-lg brackets-container shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {/* Brushed metal dark pattern overlay simulated */}
              <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-transparent to-royal-navy opacity-80" />
              
              {/* Graphic container shape simulating steel beam */}
              <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-gold/10 to-transparent pointer-events-none" />

              {/* Gold border lines framing internal contents */}
              <div className="absolute inset-4 border border-gold/5 rounded" />

              {/* Large Overlay Experience Text */}
              <div className="absolute inset-0 flex flex-col justify-between p-8 z-10">
                <div className="flex justify-between items-start">
                  <span className="font-headings font-black text-xl text-white tracking-widest leading-none">
                    IRONEX
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-gold font-headings font-bold px-2.5 py-1 bg-obsidian border border-gold/20 rounded">
                    EST. {siteContent.company.foundingYear}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="w-12 h-1.5 bg-ember rounded-full mb-2" />
                  <h4 className="font-headings text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-none">
                    FORGING STRENGTH.
                  </h4>
                  <p className="font-serif-emphasis italic text-gold text-sm">
                    {siteContent.company.tagline}
                  </p>
                </div>
              </div>
            </motion.div>
            
            {/* Absolute background accent elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-ember/5 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/5 rounded-full blur-2xl -z-10" />
          </div>

          {/* Right Column: Information & Stat Counters */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <SectionHeading
              tagline="Corporate Overview"
              title="Building High-Trust B2B Foundations"
              subtitle=""
              align="left"
              className="mb-8!"
            />

            <motion.div
              className="font-body text-slate text-sm md:text-base leading-relaxed flex flex-col gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.p variants={itemVariants}>
                Founded in {siteContent.company.foundingYear}, <strong>{siteContent.company.name}</strong> stands as a multi-disciplinary industrial B2B conglomerate. We bridge the critical gap between heavy steel fabrication, complex on-site industrial services, and circular metal recyclability.
              </motion.p>
              
              <motion.p variants={itemVariants}>
                With our registered corporate office based in Vashi, Navi Mumbai, and a heavy-equipment yard/plant based in the industrial hub of Taloja MIDC, we service national infrastructure contractors, refineries, shipyards, and manufacturing sectors.
              </motion.p>

              {/* Bullets */}
              <motion.ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2" variants={itemVariants}>
                <li className="flex items-center gap-3 text-xs md:text-sm text-white font-headings font-bold">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  ISO 9001, 14001 & 45001 CERTIFIED
                </li>
                <li className="flex items-center gap-3 text-xs md:text-sm text-white font-headings font-bold">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  GOVERNMENT CONTRACT COMPLIANCE
                </li>
                <li className="flex items-center gap-3 text-xs md:text-sm text-white font-headings font-bold">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  MODERN HEAVY EQUIPMENT FLEET
                </li>
                <li className="flex items-center gap-3 text-xs md:text-sm text-white font-headings font-bold">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  ZERO INFRASTRUCTURE ACCIDENTS
                </li>
              </motion.ul>

              {/* Stats Counters Grid */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-8 pt-8 border-t border-gold/10"
                variants={itemVariants}
              >
                {siteContent.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    <span className="font-headings text-[10px] md:text-xs tracking-wider uppercase text-slate mt-2 leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* CTA Link */}
              <motion.div variants={itemVariants} className="mt-8">
                <Link to="/about">
                  <Button variant="gold" className="text-xs">
                    Learn More About Us <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
