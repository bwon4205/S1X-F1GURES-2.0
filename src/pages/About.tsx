import { motion } from "motion/react";
import { PRICING, DISCORD_LINK } from "@/src/constants";

export default function About() {
  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-panel relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">About</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            The mission behind S1X F1GURES is to professionalize retail futures trading through institutional systems.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="section-container grid lg:grid-cols-2 gap-24 items-center">
           <div>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-8">The Philosophy</h2>
              <h3 className="text-4xl font-bold uppercase mb-8">From Chaos To Institutional Precision.</h3>
              <div className="space-y-6 text-white/50 leading-relaxed">
                <p>
                  S1X F1GURES was born from the realization that most traders fail not because of lack of effort, but because of a lack of a structured, repeatable model. The "retail" approach to trading is designed to provide exit liquidity for the institutions.
                </p>
                <p>
                  We believe that to trade like an institution, you must think and execute like one. This means prioritizing session timing, liquidity sweeps, and fair value gaps over lagging indicators and retail patterns.
                </p>
                <p>
                  Our proprietary 4 Money Maker Models (MMM) are the result of years of data-driven refinement. They aren't just setups; they are high-probability occurrences that we wait for with extreme discipline.
                </p>
              </div>
           </div>

           <div className="aspect-square glass-panel border border-brand/20 p-12 flex flex-col justify-center">
              <div className="space-y-12">
                 <div>
                    <div className="text-5xl font-display font-bold text-brand pb-4 border-b border-white/5 mb-4">Integrity</div>
                    <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">We don't sell dreams. We teach reality. Trading is a high-performance skill that requires work.</p>
                 </div>
                 <div>
                    <div className="text-5xl font-display font-bold text-brand pb-4 border-b border-white/5 mb-4">Structure</div>
                    <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">Every model is documentable, repeatable, and data-backed. No guesswork allowed.</p>
                 </div>
                 <div>
                    <div className="text-5xl font-display font-bold text-brand pb-4 border-b border-white/5 mb-4">Discipline</div>
                    <p className="text-xs text-white/40 uppercase tracking-widest leading-relaxed">A focus on the mental game and risk management as the ultimate edge.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

       <section className="py-32 bg-brand/5 border-y border-white/5">
        <div className="section-container text-center max-w-3xl mx-auto">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-8">Our Vision</h2>
          <h3 className="text-4xl font-bold uppercase mb-12">Building the most disciplined futures trading community in the world.</h3>
          <p className="text-secondary leading-relaxed mb-16">
            We aren't interested in mass-marketing to get 1,000 gamblers. We are interested in building a high-level community of 500 disciplined traders who treat the futures market like a business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href={DISCORD_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary"
            >
              Join Community
            </a>
            <a href={PRICING.MONTHLY.link} className="btn-secondary">Join Monthly - {PRICING.MONTHLY.price}</a>
            <a href={PRICING.LIFETIME.link} className="btn-secondary">Lifetime Mentorship - {PRICING.LIFETIME.price}</a>
          </div>
        </div>
      </section>

      <Founder />
    </div>
  );
}

function Founder() {
  return (
    <section className="py-32 bg-panel/20 border-y border-white/5 scroll-m-20" id="founder">
      <div className="section-container max-w-4xl text-center">
         <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">The Mind Behind MMM</h2>
         <h3 className="text-4xl md:text-5xl font-bold uppercase mb-8">Developed By Traders, For Traders.</h3>
         <div className="space-y-6 text-secondary leading-relaxed">
           <p>
             After years of navigating the chaotic noise of retail trading indicators and fake guru promises, I realized that the only constant in the market was institutional order flow.
           </p>
           <p>
             S1X F1GURES was built to solve the consistency problem. I distilled thousand of hours of chart time into the 4 Money Maker Models—systems that work in real-time, under real pressure.
           </p>
           <p>
              This isn't just a course. It's a mentorship for those who are tired of guessing and ready to build a serious career in the markets.
           </p>
         </div>
         
         <div className="mt-12 flex justify-center gap-8 border-t border-white/5 pt-12">
            <div className="text-center">
               <div className="text-2xl font-bold font-display uppercase">84%</div>
               <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">WR Consistency</div>
            </div>
         </div>
      </div>
    </section>
  );
}
