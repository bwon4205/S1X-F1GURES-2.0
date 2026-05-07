import { motion } from "motion/react";
import { Zap, Quote, ExternalLink } from "lucide-react";
import { PRICING, DISCORD_LINK } from "@/src/constants";

export default function Results() {
  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-brand/10 relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">Results</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            Institutional structure leads to objective results. Here is how S1X F1GURES members are transforming their trading.
          </p>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-12 bg-panel">
         <div className="section-container grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="text-center p-8 border-r border-white/5">
               <div className="text-4xl font-display font-bold text-brand-light mb-2">94%</div>
               <div className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Member Retention</div>
            </div>
            <div className="text-center p-8 border-r border-white/5">
               <div className="text-4xl font-display font-bold text-brand-light mb-2">15k+</div>
               <div className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Trading Days Journaled</div>
            </div>
            <div className="text-center p-8">
               <div className="text-4xl font-display font-bold text-brand-light mb-2">Top 1%</div>
               <div className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">Execution Accuracy</div>
            </div>
         </div>
      </section>

      {/* Gallery Placeholder */}
      <section className="py-32">
        <div className="section-container">
           <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-16">Trade Execution Gallery</h2>
           <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-video glass-panel border border-white/5 group relative overflow-hidden flex items-center justify-center">
                   <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/10 uppercase">MMM #{Math.ceil(i/2)} Trade Verification</div>
                   <div className="absolute top-4 right-4 text-[8px] bg-emerald-500 text-white px-2 py-1 font-bold rounded-sm opacity-50">VERIFIED</div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Testimonials Large */}
      <section className="py-32 border-t border-white/5">
        <div className="section-container space-y-8">
           {[
             { name: "NicoTrades", role: "Lifetime Member", quote: "I struggled with erratic NQ trading for 2 years. After mastering Model #3 (S1X F!GURE), I've had 3 consecutive green weeks for the first time. The structure is everything." },
             { name: "Lexi", role: "Lifetime Member", quote: "Model #1 is literally an ATM when you catch the OTE alignment on a HTF level. The risk management modules are also absolute gold. Totally worth the investment." },
             { name: "Jason", role: "Lifetime Member", quote: "Institutional structure is exactly what I was missing. The precision models are game changers for futures execution." }
           ].map((testimonial, i) => (
             <div key={i} className="p-12 glass-panel border border-white/5 grid lg:grid-cols-3 gap-12 items-center">
                <div className="lg:col-span-1">
                   <div className="w-16 h-16 bg-white/5 rounded-full mb-6" />
                   <div className="text-lg font-bold uppercase tracking-widest mb-1">{testimonial.name}</div>
                   <div className="text-xs text-brand-light font-bold uppercase tracking-widest">{testimonial.role}</div>
                </div>
                <div className="lg:col-span-2 relative">
                   <Quote className="absolute -top-8 -left-8 w-16 h-16 text-white/5" />
                   <p className="text-white/70 italic leading-relaxed text-lg">
                      {testimonial.quote}
                   </p>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center bg-brand/5">
         <div className="section-container">
            <h3 className="text-4xl font-bold uppercase mb-12">Ready To Become A Case Study?</h3>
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
    </div>
  );
}
