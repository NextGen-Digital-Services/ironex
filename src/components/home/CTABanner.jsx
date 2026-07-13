import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import Button from '../common/Button';
import { siteContent } from '../../data/siteContent';

export default function CTABanner() {
  const whatsappUrl = `https://wa.me/${siteContent.company.contact.whatsapp}?text=${encodeURIComponent('Hello Ironex, I have a project enquiry.')}`;

  return (
    <section className="py-20 bg-gradient-to-t from-royal-navy/30 to-obsidian border-t border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <motion.div
          className="glass-card brackets-container rounded-lg p-10 md:p-16 text-center max-w-5xl mx-auto overflow-hidden relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-gold/5 to-transparent pointer-events-none" />
          
          <span className="font-headings font-bold text-xs uppercase tracking-widest text-gold mb-4 block">
            Let's Collaborate
          </span>
          
          <h2 className="font-headings text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
            Ready to Build and Secure Your Infrastructure?
          </h2>
          
          <p className="font-body text-slate text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Connect with our sales and technical estimation team today. We provide transparent billing, DNV/ISO compliance documentation, and rapid execution.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="primary" className="w-full sm:w-auto">
                Get a Quote <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="secondary" className="w-full sm:w-auto flex items-center justify-center gap-2">
                WhatsApp Inquiry <MessageSquare className="w-4 h-4 text-gold-bright" />
              </Button>
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
