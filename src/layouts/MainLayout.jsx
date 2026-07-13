import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhatsAppButton from '../components/common/WhatsAppButton';
import useSmoothScroll from '../hooks/useSmoothScroll';

export default function MainLayout({ children }) {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Initialise Lenis smooth scroll
  useSmoothScroll();

  return (
    <div className="relative min-h-screen flex flex-col bg-obsidian text-steel-silver antialiased">
      {/* Noise overlay across the whole site */}
      <div className="noise-overlay" />
      
      {/* Global Navigation */}
      <Navbar />
      
      {/* Page Content */}
      <main className="flex-grow pt-[72px] lg:pt-[88px] relative z-10">
        {children}
      </main>
      
      {/* Global Footer */}
      <Footer />
      
      {/* Floating CTA */}
      <WhatsAppButton />
    </div>
  );
}
