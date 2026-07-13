import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ServicesHero from '../components/services/ServicesHero';
import ServiceCard from '../components/services/ServiceCard';
import ProcessStepper from '../components/services/ProcessStepper';
import CTABanner from '../components/home/CTABanner';

export default function Services() {
  useEffect(() => {
    document.title = "Industrial Demolition, Cleaning & Leasing | IRONEX STEEL AND INFRA LLP";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ServicesHero />
      
      <ServiceCard />
      
      <ProcessStepper />
      
      <CTABanner />
    </motion.div>
  );
}
