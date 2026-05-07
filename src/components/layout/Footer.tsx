import { Link } from "react-router-dom";
import { BRAND_NAME, NAVIGATION_LINKS } from "@/src/constants";

export default function Footer() {
  return (
    <footer className="bg-panel pt-24 pb-12 px-6 lg:px-12 border-t border-white/5">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24 mb-24">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-brand flex items-center justify-center rounded-sm">
              <span className="text-[10px] font-bold tracking-tighter">S1X</span>
            </div>
            <span className="font-display font-bold text-xl tracking-[0.2em]">{BRAND_NAME}</span>
          </Link>
          <p className="text-secondary max-w-sm mb-8">
            Premium institutional futures trading mentorship platform powered by proprietary high-probability MMM systems. Built for the disciplined.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-8 text-white/40">Navigation</h4>
          <ul className="space-y-4">
            {NAVIGATION_LINKS.map(link => (
              <li key={link.name}>
                <Link to={link.href} className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px]">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-8 text-white/40">Legal</h4>
          <ul className="space-y-4">
            <li>
              <Link to="/terms" className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px]">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/terms#privacy" className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms#disclaimer" className="text-sm text-white/60 hover:text-white transition-colors uppercase tracking-widest text-[10px]">
                Risk Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} {BRAND_NAME}. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[10px] text-white/30 uppercase tracking-[0.2em]">
          TRADING INVOLVES SIGNIFICANT RISK OF LOSS.
        </p>
      </div>
    </footer>
  );
}
