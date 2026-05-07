import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight } from "lucide-react";
import { NAVIGATION_LINKS, BRAND_NAME, PRICING, DISCORD_LINK } from "@/src/constants";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 lg:px-12",
        scrolled ? "py-4 bg-background/80 backdrop-blur-md border-bottom border-white/5" : "py-8 bg-transparent"
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand flex items-center justify-center rounded-sm group-hover:shadow-[0_0_15px_rgba(25,40,65,0.8)] transition-all">
            <span className="text-[10px] font-bold tracking-tighter">S1X</span>
          </div>
          <span className="font-display font-bold text-xl tracking-[0.2em]">{BRAND_NAME}</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {NAVIGATION_LINKS.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-xs uppercase tracking-widest font-medium transition-colors hover:text-white",
                location.pathname === link.href ? "text-white" : "text-white/50"
              )}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href={DISCORD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary py-3 px-6 text-[10px]"
          >
            Join Community <ChevronRight className="w-3 h-3" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/5 p-8 lg:hidden flex flex-col gap-6"
          >
            {NAVIGATION_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm uppercase tracking-[0.2em] font-medium transition-colors",
                  location.pathname === link.href ? "text-white" : "text-white/40"
                )}
              >
                {link.name}
              </Link>
            ))}
            <hr className="border-white/5" />
            <a 
              href={DISCORD_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              Join Community
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
