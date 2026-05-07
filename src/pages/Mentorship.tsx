import { motion } from "motion/react";
import { PRICING, DISCORD_LINK } from "@/src/constants";
import { Check, ShieldCheck, Zap, BarChart3, Globe, Users } from "lucide-react";

export default function Mentorship() {
  const curriculum = [
    { title: "Module 1: The Foundations", icon: Globe, items: ["Futures Market Basics", "Institutional Language", "HTF Bias Building"] },
    { title: "Module 2: Liquidity & Structure", icon: BarChart3, items: ["Internal vs External Liquidity", "Market Structure Shifts", "PD Array Deep Dive"] },
    { title: "Module 3: MMM Systems", icon: Zap, items: ["The 4 Specific Models", "Entry Mechanics", "Stop Placement Logic"] },
    { title: "Module 4: Risk & Scale", icon: ShieldCheck, items: ["RR Optimization", "Journaling Systems", "Funding Journeys"] },
  ];

  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-brand/5 relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">The Mentorship</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            A structured path for serious traders looking to master the S1X framework and gain a repeatable edge in futures.
          </p>
        </div>
      </section>

      {/* Curriculum Grid */}
      <section className="py-32">
        <div className="section-container">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-16">Educational Roadmap</h2>
          <div className="grid md:grid-cols-2 gap-8">
             {curriculum.map((mod, i) => (
               <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 glass-panel border border-white/5"
               >
                 <mod.icon className="w-10 h-10 text-brand-light mb-8 opacity-40" />
                 <h4 className="text-xl font-bold uppercase tracking-widest mb-6">{mod.title}</h4>
                 <ul className="space-y-4">
                    {mod.items.map(item => (
                      <li key={item} className="flex items-center gap-3 text-sm text-white/40">
                         <div className="w-1 h-1 bg-brand rounded-full" />
                         {item}
                      </li>
                    ))}
                 </ul>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-32 bg-panel/30 border-y border-white/5">
        <div className="section-container">
           <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-16 text-center">Membership Comparison</h2>
           <div className="max-w-4xl mx-auto overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-6 text-[10px] uppercase tracking-[0.3em] font-bold text-white/30">Feature</th>
                    <th className="py-6 text-center text-xs uppercase tracking-[0.2em] font-bold">Monthly - {PRICING.MONTHLY.price}</th>
                    <th className="py-6 text-center text-xs uppercase tracking-[0.2em] font-bold text-brand-light">Lifetime - {PRICING.LIFETIME.price}</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                   {[
                    "MMM System Access",
                    "Educational Library",
                    "Community Discord",
                    "Session Analysis",
                    "Advanced Psychology",
                    "Future Updates",
                    "Priority Mentorship",
                   ].map((feat, idx) => (
                     <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-6 font-medium text-white/60">{feat}</td>
                        <td className="py-6 text-center">{idx < 5 ? <Check className="w-4 h-4 mx-auto text-emerald-500" /> : <div className="w-4 h-px bg-white/10 mx-auto" />}</td>
                        <td className="py-6 text-center bg-brand/5"><Check className="w-4 h-4 mx-auto text-brand-light font-bold" /></td>
                     </tr>
                   ))}
                </tbody>
              </table>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center">
         <div className="section-container">
            <h3 className="text-3xl md:text-5xl font-bold uppercase mb-12">Commit To Your Consistency Today.</h3>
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
