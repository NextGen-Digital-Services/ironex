import { siteContent } from '../../data/siteContent';

export default function MapEmbed() {
  return (
    <div className="glass-card brackets-container rounded-lg p-2 overflow-hidden aspect-[21/9] min-h-[300px] border border-gold/15 relative">
      <iframe
        title="IRONEX Plant Location"
        src={siteContent.company.googleMapsEmbed}
        width="100%"
        height="100%"
        style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
