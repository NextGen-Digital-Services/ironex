import { motion } from 'framer-motion';
import SectionHeading from '../common/SectionHeading';
import { siteContent } from '../../data/siteContent';

export default function CompanyStory() {
  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start">
            <SectionHeading
              tagline="Our History & Ambition"
              title="From Metal Recycling to Heavy Operations"
              align="left"
              className="mb-8!"
            />

            <div className="font-body text-slate text-sm md:text-base leading-relaxed flex flex-col gap-6">
              <p>
                <strong>{siteContent.company.name}</strong> was registered with a vision to streamline complex corporate industrial requirements. We recognized that heavy industries required a single, highly integrated contractor capable of delivering robust steel fabrication while managing on-site demolition and scrap reclamation in compliance with environmental standards.
              </p>
              
              <p>
                What started as a specialized metallic scrap grading unit quickly expanded into heavy machinery leasing and structural demolition. By {siteContent.company.foundingYear + 2}, we established our custom manufacturing plant in Taloja, manufacturing cargo containers, specialized DNV baskets, and custom SCADA portable cabins.
              </p>
              
              <p>
                Today, we serve major national names including reliance contractors, public sector oil refineries, and port operators, ensuring high standards of safety compliance (ISO 45001) and engineering precision.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Frame with certificate styling */}
          <div className="lg:col-span-5 relative">
            <motion.div
              className="glass-card brackets-container rounded-lg p-8 bg-charcoal/80 border border-gold/10 relative overflow-hidden flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="font-headings text-lg font-bold text-white uppercase tracking-wider border-b border-gold/10 pb-4">
                Operational Locations
              </h3>

              <div className="flex flex-col gap-4 font-body text-sm text-slate">
                <div className="p-4 bg-obsidian/50 border-l-2 border-gold rounded">
                  <h4 className="font-headings font-bold text-xs uppercase text-white tracking-wider mb-1">
                    Corporate Office — Vashi
                  </h4>
                  <p className="text-xs leading-normal">
                    Handling financial clearance, corporate licensing, government tenders, and client project alignments.
                  </p>
                </div>

                <div className="p-4 bg-obsidian/50 border-l-2 border-ember rounded">
                  <h4 className="font-headings font-bold text-xs uppercase text-white tracking-wider mb-1">
                    Taloja Heavy Yard & Plant
                  </h4>
                  <p className="text-xs leading-normal">
                    Handling raw steel fabrication, container leasing fleets, scrap sorting sorting yards, and crane maintenance facilities.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
