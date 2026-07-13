import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUp } from 'lucide-react';
import { siteContent } from '../../data/siteContent';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal border-t border-gold/10 pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Logo & Certifications */}
          <div className="flex flex-col gap-6">
            <div>
              <Link to="/" className="flex flex-col items-start select-none">
                <span className="font-headings text-2xl font-black tracking-widest text-white leading-none">
                  IRONEX
                </span>
                <span className="font-serif-emphasis italic text-gold text-xs leading-none mt-1">
                  Steel & Infra LLP
                </span>
              </Link>
              <p className="mt-4 text-slate text-sm font-body leading-relaxed">
                {siteContent.company.description}
              </p>
            </div>
            
            {/* Certifications badges */}
            <div className="flex flex-col gap-2 pt-2 border-t border-gold/10">
              <span className="text-xs uppercase tracking-wider font-headings font-bold text-gold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-bright" /> Certifications & Compliance
              </span>
              <div className="flex flex-wrap gap-2 mt-1">
                {siteContent.certifications.slice(0, 3).map((cert, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-headings font-bold tracking-wide uppercase px-2 py-1 bg-obsidian border border-gold/10 rounded text-slate hover:border-gold/30 hover:text-gold transition-colors duration-300"
                    title={cert.detail}
                  >
                    {cert.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-headings text-sm font-bold tracking-wider text-white uppercase mb-6 relative pb-2 inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-ember"></span>
            </h3>
            <ul className="flex flex-col gap-3 font-body text-sm">
              {siteContent.navigation.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate hover:text-gold transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="h-[1px] w-0 bg-gold group-hover:w-3 transition-all duration-300"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verticals */}
          <div>
            <h3 className="font-headings text-sm font-bold tracking-wider text-white uppercase mb-6 relative pb-2 inline-block">
              Core Verticals
              <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-ember"></span>
            </h3>
            <ul className="flex flex-col gap-3 font-body text-sm">
              {siteContent.verticals.map((v) => (
                <li key={v.id}>
                  <Link
                    to={v.link}
                    className="text-slate hover:text-gold transition-colors duration-300 flex items-center gap-1 group"
                  >
                    <span className="h-[1px] w-0 bg-gold group-hover:w-3 transition-all duration-300"></span>
                    {v.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-headings text-sm font-bold tracking-wider text-white uppercase mb-6 relative pb-2 inline-block">
                Corporate Contact
                <span className="absolute bottom-0 left-0 w-8 h-[2px] bg-ember"></span>
              </h3>
              <ul className="flex flex-col gap-4 font-body text-sm text-slate">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col text-xs leading-relaxed">
                    <a href={`tel:${siteContent.company.contact.phone}`} className="hover:text-gold transition-colors">{siteContent.company.contact.phone}</a>
                    <a href={`tel:${siteContent.company.contact.alternatePhone}`} className="hover:text-gold transition-colors">{siteContent.company.contact.alternatePhone}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col text-xs leading-relaxed">
                    <a href={`mailto:${siteContent.company.contact.email}`} className="hover:text-gold transition-colors">{siteContent.company.contact.email}</a>
                    <a href={`mailto:${siteContent.company.contact.salesEmail}`} className="hover:text-gold transition-colors">{siteContent.company.contact.salesEmail}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col text-xs leading-normal">
                    <span className="font-bold text-gold text-[10px] uppercase tracking-wider">Registered Office</span>
                    <span>{siteContent.company.addresses.office}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col text-xs leading-normal">
                    <span className="font-bold text-gold text-[10px] uppercase tracking-wider">Yard & Plant</span>
                    <span>{siteContent.company.addresses.yard}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gold/10 w-full mb-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-body text-xs text-slate">
          <p>© {new Date().getFullYear()} {siteContent.company.name}. All Rights Reserved.</p>
          <p className="max-w-md text-center md:text-right text-[10px] opacity-70">
            Note: Core infrastructure properties, regulatory alignments, and operational capacities shown are representative.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded bg-obsidian border border-gold/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors duration-300 group cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
