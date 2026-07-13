import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteContent } from '../../data/siteContent';

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-8">
      
      {/* Phone numbers card */}
      <div className="glass-card rounded-lg p-6 flex gap-4 items-start border border-gold/10">
        <div className="w-12 h-12 rounded bg-obsidian border border-gold/15 flex items-center justify-center shrink-0">
          <Phone className="w-5 h-5 text-gold-bright" />
        </div>
        <div>
          <h4 className="font-headings font-extrabold text-sm text-white uppercase tracking-wider mb-2">
            Telecommunication
          </h4>
          <p className="font-body text-xs text-slate mb-1">Office Hours Support:</p>
          <a href={`tel:${siteContent.company.contact.phone}`} className="font-body font-bold text-sm text-white hover:text-gold transition-colors block">
            {siteContent.company.contact.phone}
          </a>
          <a href={`tel:${siteContent.company.contact.alternatePhone}`} className="font-body text-xs text-slate hover:text-gold transition-colors block mt-1">
            {siteContent.company.contact.alternatePhone}
          </a>
        </div>
      </div>

      {/* Corporate Emails card */}
      <div className="glass-card rounded-lg p-6 flex gap-4 items-start border border-gold/10">
        <div className="w-12 h-12 rounded bg-obsidian border border-gold/15 flex items-center justify-center shrink-0">
          <Mail className="w-5 h-5 text-gold-bright" />
        </div>
        <div>
          <h4 className="font-headings font-extrabold text-sm text-white uppercase tracking-wider mb-2">
            Email Correspondence
          </h4>
          <p className="font-body text-xs text-slate mb-1">General Inquiries:</p>
          <a href={`mailto:${siteContent.company.contact.email}`} className="font-body font-bold text-sm text-white hover:text-gold transition-colors block">
            {siteContent.company.contact.email}
          </a>
          <p className="font-body text-xs text-slate mb-1 mt-3">Sales & Estimation:</p>
          <a href={`mailto:${siteContent.company.contact.salesEmail}`} className="font-body font-bold text-sm text-white hover:text-gold transition-colors block">
            {siteContent.company.contact.salesEmail}
          </a>
        </div>
      </div>

      {/* Locations card */}
      <div className="glass-card rounded-lg p-6 flex gap-4 items-start border border-gold/10">
        <div className="w-12 h-12 rounded bg-obsidian border border-gold/15 flex items-center justify-center shrink-0">
          <MapPin className="w-5 h-5 text-gold-bright" />
        </div>
        <div className="font-body text-xs text-slate flex flex-col gap-3">
          <div>
            <h4 className="font-headings font-extrabold text-sm text-white uppercase tracking-wider mb-1">
              Registered Office
            </h4>
            <p className="leading-relaxed">{siteContent.company.addresses.office}</p>
          </div>
          <div>
            <h4 className="font-headings font-extrabold text-sm text-white uppercase tracking-wider mb-1">
              Yard & Operations Plant
            </h4>
            <p className="leading-relaxed">{siteContent.company.addresses.yard}</p>
          </div>
        </div>
      </div>

      {/* Timing details */}
      <div className="glass-card rounded-lg p-6 flex gap-4 items-start border border-gold/10">
        <div className="w-12 h-12 rounded bg-obsidian border border-gold/15 flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5 text-gold-bright" />
        </div>
        <div>
          <h4 className="font-headings font-extrabold text-sm text-white uppercase tracking-wider mb-2">
            Operational Hours
          </h4>
          <p className="font-body text-xs text-slate">
            Monday - Saturday: 09:00 AM - 06:00 PM <br />
            Sunday: Closed (Operations maintenance check)
          </p>
        </div>
      </div>

    </div>
  );
}
