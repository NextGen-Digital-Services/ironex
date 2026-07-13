import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

const milestones = [
  {
    year: siteContent.company.foundingYear.toString(),
    title: "Company Foundation",
    desc: "IRONEX was incorporated with core business segments in mechanical scrap sorting and industrial logistics support.",
  },
  {
    year: (siteContent.company.foundingYear + 2).toString(),
    title: "Taloja MIDC Plant",
    desc: "Acquired a dedicated heavy fabrication plant. Commenced custom container design, portable cabins, and dry cargo box assembly.",
  },
  {
    year: (siteContent.company.foundingYear + 4).toString(),
    title: "ISO Certifications & Refining Contracts",
    desc: "Obtained ISO 9001, 14001, and 45001. Awarded prime subcontracts for refinery tank descaling and oil rig port clearance.",
  },
  {
    year: (siteContent.company.foundingYear + 6).toString(),
    title: "Crane Fleet & Heavy Demolition Expansion",
    desc: "Expanded heavy equipment leasing pool to include heavy cranes up to 250 tons. Completed major industrial factory demolition jobs.",
  },
];

export default function Timeline() {
  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Our Path So Far"
          title="Milestones & Growth Journey"
          subtitle="Track our expansion from a regional industrial partner to a structured engineering corporation."
        />

        <div className="relative max-w-4xl mx-auto mt-16 pl-8 sm:pl-0">
          {/* Vertical line through timeline (only on sm and larger screens) */}
          <div className="absolute left-0 sm:left-1/2 top-0 bottom-0 w-[2px] bg-charcoal -translate-x-[1px]" />
          
          {/* Active colored line drawing effect */}
          <motion.div
            className="absolute left-0 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold via-ember to-charcoal -translate-x-[1px] origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          <div className="flex flex-col gap-12 sm:gap-16">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:justify-start' : 'sm:justify-end'
                  } w-full`}
                >
                  {/* Timeline node dot */}
                  <div className="absolute left-0 sm:left-1/2 top-1.5 w-4 h-4 rounded-full bg-obsidian border-2 border-gold -translate-x-2 z-10 flex items-center justify-center">
                    <motion.div
                      className="w-1.5 h-1.5 rounded-full bg-ember"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    />
                  </div>

                  {/* Milestone Card */}
                  <motion.div
                    className={`w-full sm:w-[45%] pl-6 sm:pl-0 ${
                      isEven ? 'sm:text-right sm:pr-8' : 'sm:text-left sm:pl-8'
                    }`}
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <div className="glass-card rounded p-6 bg-charcoal/40 hover:border-gold/30 transition-all duration-300">
                      <span className="font-headings text-xl md:text-2xl font-black text-gold tracking-widest block mb-2">
                        {milestone.year}
                      </span>
                      <h4 className="font-headings text-sm md:text-base font-extrabold text-white uppercase tracking-wider mb-2">
                        {milestone.title}
                      </h4>
                      <p className="font-body text-slate text-xs leading-relaxed">
                        {milestone.desc}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
