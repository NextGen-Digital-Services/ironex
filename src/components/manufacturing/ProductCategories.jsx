import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteContent } from '../../data/siteContent';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function ProductCategories({ onProductSelect }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Containers', 'Cabins', 'Specialized'];

  const filteredProducts = activeFilter === 'All'
    ? siteContent.products
    : siteContent.products.filter(p => p.category === activeFilter);

  return (
    <section className="py-20 bg-obsidian relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Fabrication Offerings"
          title="Product Lineup"
          subtitle="Engineered with structural calculation certificates, high corrosion-resistance coatings, and marine welding quality compliance."
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-headings font-bold text-xs tracking-wider uppercase px-6 py-2.5 rounded transition-all duration-300 border cursor-pointer ${
                activeFilter === cat
                  ? 'bg-gold text-obsidian border-gold font-black'
                  : 'bg-charcoal text-slate border-gold/10 hover:border-gold/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={product.id}
                className="glass-card rounded-lg overflow-hidden flex flex-col justify-between group hover:border-gold/30 transition-all duration-300 relative"
              >
                {/* Visual placeholder box representing product */}
                <div className="aspect-[16/10] bg-gradient-to-tr from-charcoal to-royal-navy/40 relative flex items-center justify-center border-b border-gold/5 group-hover:border-gold/20 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />
                  
                  {/* Decorative outline drawing container to match theme */}
                  <div className="w-3/4 h-1/2 border border-gold/20 relative flex items-center justify-center group-hover:border-gold/50 transition-all duration-300">
                    <span className="font-headings font-extrabold text-[10px] tracking-widest text-gold/40 group-hover:text-gold transition-colors uppercase">
                      {product.name.split(" ")[0]} STEEL UNIT
                    </span>
                    
                    {/* Corner bracket accents inside frame */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/30" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/30" />
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] font-headings font-bold uppercase tracking-widest text-gold bg-gold/5 border border-gold/10 px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                    
                    <h3 className="font-headings text-lg font-black text-white uppercase tracking-tight mt-3 mb-2 group-hover:text-gold transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    <p className="font-body text-slate text-xs leading-relaxed mb-6">
                      {product.description}
                    </p>
                  </div>

                  <Button
                    variant="secondary"
                    className="text-[10px] py-2 px-4 justify-center w-full"
                    onClick={() => onProductSelect(product)}
                  >
                    View Details & Enquire
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
