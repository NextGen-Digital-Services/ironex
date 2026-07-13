import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import VerticalsOverview from '../components/home/VerticalsOverview';
import WhoWeAre from '../components/home/WhoWeAre';
import CertificationsStrip from '../components/home/CertificationsStrip';
import ProductsServicesGrid from '../components/home/ProductsServicesGrid';
import ClientsMarquee from '../components/home/ClientsMarquee';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  useEffect(() => {
    document.title = "IRONEX STEEL AND INFRA LLP | Forging Industrial Excellence";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <VerticalsOverview />
      <WhoWeAre />
      <CertificationsStrip />
      <ProductsServicesGrid />
      <ClientsMarquee />
      <CTABanner />
    </motion.div>
  );
}
