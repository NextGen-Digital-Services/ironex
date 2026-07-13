import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Manufacturing from './pages/Manufacturing';
import Services from './pages/Services';
import ScrapTrading from './pages/ScrapTrading';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Loader from './components/common/Loader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate first paint loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Premium Loader sequence */}
      <Loader isLoading={isLoading} />

      {!isLoading && (
        <Router>
          <MainLayout>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/manufacturing" element={<Manufacturing />} />
                <Route path="/services" element={<Services />} />
                <Route path="/scrap-trading" element={<ScrapTrading />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </MainLayout>
        </Router>
      )}
    </>
  );
}

export default App;
