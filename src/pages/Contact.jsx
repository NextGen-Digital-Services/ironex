import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';
import MapEmbed from '../components/contact/MapEmbed';
import SectionHeading from '../components/common/SectionHeading';

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us & B2B Inquiry | IRONEX STEEL AND INFRA LLP";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-12 bg-obsidian relative z-10"
    >
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Get In Touch"
          title="Contact Us"
          subtitle="Submit custom dimensions, leasing rates queries, or book an inspection. Our managers answer within 2 business hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 mb-16 items-start">
          {/* Left: Contact Info details */}
          <div className="lg:col-span-4">
            <ContactInfo />
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>

        {/* Map Container */}
        <div className="mt-16 pt-12 border-t border-gold/10">
          <div className="mb-8 text-left">
            <h4 className="font-headings font-bold text-sm text-white uppercase tracking-wider mb-2">
              Operational Yard Mapping
            </h4>
            <p className="font-body text-xs text-slate">
              Plot 12-A, MIDC Industrial Area, Taloja Yard. Heavy transport fleets, raw metal segregation, and shipping docks.
            </p>
          </div>
          <MapEmbed />
        </div>

      </div>
    </motion.div>
  );
}
