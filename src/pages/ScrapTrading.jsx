import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ScrapHero from '../components/scrap/ScrapHero';
import ScrapCategories from '../components/scrap/ScrapCategories';
import ScrapGallery from '../components/scrap/ScrapGallery';
import CTABanner from '../components/home/CTABanner';

export default function ScrapTrading() {
  useEffect(() => {
    document.title = "Ferrous & Non-Ferrous Scrap Trading | IRONEX STEEL AND INFRA LLP";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ScrapHero />
      
      <ScrapCategories />
      
      <ScrapGallery />
      
      <CTABanner />
    </motion.div>
  );
}
