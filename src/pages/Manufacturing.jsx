import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ManufacturingHero from '../components/manufacturing/ManufacturingHero';
import ProductCategories from '../components/manufacturing/ProductCategories';
import CapabilitiesCards from '../components/manufacturing/CapabilitiesCards';
import GalleryLightbox from '../components/manufacturing/GalleryLightbox';
import CTABanner from '../components/home/CTABanner';

export default function Manufacturing() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    document.title = "Cargo Container & Cabin Manufacturing | IRONEX STEEL AND INFRA LLP";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ManufacturingHero />
      
      <ProductCategories onProductSelect={setSelectedProduct} />
      
      <CapabilitiesCards />
      
      <CTABanner />

      {/* Specification sheet modal details */}
      <GalleryLightbox
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </motion.div>
  );
}
