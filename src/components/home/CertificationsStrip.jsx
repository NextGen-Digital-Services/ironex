import { motion } from 'framer-motion';
import { Shield, Award, CheckSquare, Zap, FileText } from 'lucide-react';
import { siteContent } from '../../data/siteContent';

const icons = [Shield, Award, CheckSquare, Zap, FileText];

export default function CertificationsStrip() {
  return (
    <section className="py-12 bg-charcoal border-y border-gold/10 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Title/Label above the strip */}
        <div className="text-center mb-8">
          <span className="font-headings font-bold text-xs uppercase tracking-widest text-gold bg-obsidian border border-gold/10 px-3 py-1 rounded-sm">
            Operational Standards & Credentials
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 items-center justify-items-center">
          {siteContent.certifications.map((cert, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={idx}
                className="flex flex-col items-center text-center p-4 bg-obsidian/40 border border-gold/5 rounded w-full max-w-[200px] group hover:border-gold/20 hover:bg-obsidian/85 transition-all duration-300"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Icon className="w-6 h-6 text-gold group-hover:text-gold-bright mb-3 transition-colors duration-300" />
                <h4 className="font-headings font-extrabold text-sm text-white leading-tight">
                  {cert.name}
                </h4>
                <p className="font-body text-[10px] text-slate mt-1 leading-snug">
                  {cert.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
