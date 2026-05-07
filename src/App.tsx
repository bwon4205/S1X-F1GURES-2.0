import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Home from "@/src/pages/Home";
import Mentorship from "@/src/pages/Mentorship";
import Results from "@/src/pages/Results";
import About from "@/src/pages/About";
import FAQ from "@/src/pages/FAQ";
import Contact from "@/src/pages/Contact";
import Terms from "@/src/pages/Terms";
import { PRICING } from "@/src/constants";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-background selection:bg-brand selection:text-white">
        <Navbar />
        <main className="flex-grow pt-20 lg:pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mentorship" element={<Mentorship />} />
            <Route path="/results" element={<Results />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Sticky Mobile CTA */}
        <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50 flex gap-2">
          <a 
            href={PRICING.MONTHLY.link} 
            className="flex-1 bg-brand text-white py-4 rounded-sm text-[10px] font-bold tracking-widest text-center shadow-2xl border border-white/10 uppercase"
          >
            Monthly - {PRICING.MONTHLY.price}
          </a>
          <a 
            href={PRICING.LIFETIME.link} 
            className="flex-1 bg-panel border border-brand/50 text-white py-4 rounded-sm text-[10px] font-bold tracking-widest text-center shadow-2xl uppercase"
          >
            Lifetime - {PRICING.LIFETIME.price}
          </a>
        </div>
      </div>
    </Router>
  );
}
