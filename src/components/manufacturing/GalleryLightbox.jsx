import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const specsMap = {
  "cargo-containers": [
    "Material: Cor-Ten anti-corrosive structural steel.",
    "Flooring: 28mm marine-grade plywood or checker plate steel.",
    "Welding: MIG full seal weld certified under marine survey standard.",
    "Locking gear: Double-sided heavy-duty cam bars.",
  ],
  "reefer-containers": [
    "Thermal range: -30°C to +30°C digital controller.",
    "Insulation: Polyurethane foam sandwich panel design.",
    "Lining: Food-grade stainless steel interior paneling.",
    "Power: 3-Phase dual supply backup socket.",
  ],
  "portable-cabins": [
    "Frame: Heavy channel profile main columns.",
    "Electricals: Standard modular switches, concealed wiring, distribution box.",
    "Insulation: Glasswool/EPS foam wall sheets.",
    "Windows: Double-glazed sliding UPVC frames.",
  ],
  "bunker-houses": [
    "Design: Heavy skid mounted with towing brackets.",
    "HVAC: Pre-installed heavy industrial split AC units.",
    "Acoustics: Faint noise acoustic foam sheets.",
    "Bathrooms: Integrated plumbing sanitary fittings.",
  ],
  "cargo-basket": [
    "Compliance: DNV 2.7-1 / EN 12079 offshore cargo standard.",
    "Sling gear: Four-leg wire-rope master link assemblies.",
    "Finishing: Hot-dip galvanized steel frames.",
    "Testing: MPI weld inspection documentation provided.",
  ],
};

export default function GalleryLightbox({ product, onClose }) {
  if (!product) return null;

  const specs = specsMap[product.id] || [
    "Standard heavy-duty steel channel bases.",
    "Anti-corrosive premium primer and finish coatings.",
    "Fully customizable modular structural options.",
    "Rigorous load testing certificates provided."
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Background dark overlay */}
        <motion.div
          className="absolute inset-0 bg-obsidian/90 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Container */}
        <motion.div
          className="glass-card brackets-container rounded-lg p-6 md:p-10 w-full max-w-2xl bg-charcoal border border-gold/25 relative z-10 overflow-hidden"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate hover:text-gold transition-colors cursor-pointer"
            aria-label="Close details modal"
          >
            <X className="w-6 h-6" />
          </button>

          <div>
            <span className="text-[10px] font-headings font-bold uppercase tracking-widest text-gold bg-gold/5 border border-gold/10 px-2 py-0.5 rounded">
              {product.category} Specifications
            </span>
            
            <h2 className="font-headings text-2xl md:text-3xl font-black text-white uppercase tracking-tight mt-4 mb-2">
              {product.name}
            </h2>
            
            <p className="font-body text-slate text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            <h3 className="font-headings text-xs font-bold uppercase tracking-widest text-gold border-b border-gold/10 pb-2 mb-4">
              Structural Data Sheet
            </h3>

            <ul className="flex flex-col gap-3 mb-8">
              {specs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-white font-body leading-normal">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to={`/contact?product=${product.id}`} className="w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto text-xs py-3">
                  Enquire For This Model <Mail className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Button
                variant="secondary"
                className="w-full sm:w-auto text-xs py-3"
                onClick={onClose}
              >
                Close Spec Sheet
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
