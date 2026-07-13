import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AboutHero from '../components/about/AboutHero';
import CompanyStory from '../components/about/CompanyStory';
import CoreValues from '../components/about/CoreValues';
import Timeline from '../components/about/Timeline';
import CTABanner from '../components/home/CTABanner';

export default function About() {
  useEffect(() => {
    document.title = "About Us | IRONEX STEEL AND INFRA LLP";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AboutHero />
      <CompanyStory />
      <CoreValues />
      <Timeline />
      <CTABanner />
    </motion.div>
  );
}
