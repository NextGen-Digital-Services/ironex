import { motion } from 'framer-motion';
import { siteContent } from '../../data/siteContent';

export default function ClientsMarquee() {
  // Double the list to create a seamless loop
  const clientList = [...siteContent.clients, ...siteContent.clients];

  return (
    <section className="py-16 bg-charcoal/50 border-t border-gold/5 overflow-hidden relative z-10">
      <div className="container mx-auto px-4 md:px-8 mb-8 text-center">
        <span className="font-headings font-bold text-xs uppercase tracking-widest text-slate">
          Trusted Partners & Client Relations
        </span>
      </div>

      {/* Infinite scrolling block wrapper */}
      <div className="relative w-full flex items-center justify-center overflow-hidden">
        {/* Left Fade Mask */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
        
        {/* Right Fade Mask */}
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee py-4 flex items-center gap-12 md:gap-20">
          {clientList.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 shrink-0"
            >
              {/* Logo block */}
              <div className="w-8 h-8 rounded-sm bg-gold/10 border border-gold/20 flex items-center justify-center font-headings font-black text-gold text-xs">
                {client.substring(0, 2).toUpperCase()}
              </div>
              <span className="font-headings text-lg md:text-xl font-bold tracking-wider text-slate hover:text-white transition-colors duration-300 select-none">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
