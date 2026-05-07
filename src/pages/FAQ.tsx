import { ChevronRight } from "lucide-react";

export default function FAQ() {
  const faqs = [
    { q: "Is this beginner friendly?", a: "The mentorship covers everything from the foundations to advanced execution. While some basic knowledge helps, we teach you everything needed to understand the MMM systems." },
    { q: "What markets do you trade?", a: "We primarily focus on US Futures (ES/NQ) but the concepts (MMM) are applicable to any liquid asset, including Forex and Crypto." },
    { q: "Is this futures focused?", a: "Yes, our main educational content and execution examples are based on the Futures market (CME/CBOT indices)." },
    { q: "How long do I have access?", a: "Monthly members have access for the duration of their active subscription. Lifetime members have access forever with a one-time payment." },
    { q: "What platforms do you use?", a: "We use TradingView for analysis and various futures brokers like Tradovate or NinjaTrader for execution." },
    { q: "What are the MMM systems?", a: "The 4 Money Maker Models are proprietary high-probability execution systems based on institutional order flow and session timing." },
    { q: "Is this financial advice?", a: "No. All content is for educational purposes only. Trading involves risk." },
    { q: "Can I cancel monthly anytime?", a: "Yes, you can manage your subscription easily through the Whop dashboard at any time." },
    { q: "What makes this mentorship different?", a: "We focus on institutional logic, session-specific timing, and proprietary models rather than generic retail patterns or indicators." }
  ];

  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-panel relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">FAQ</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            Everything you need to know about the S1X F1GURES mentorship and our trading philosophy.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="section-container">
           <div className="max-w-4xl mx-auto space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-white/5 bg-panel-light p-8 hover:border-brand/40 transition-colors cursor-default">
                  <h4 className="text-md font-bold uppercase tracking-widest mb-4 flex justify-between items-center text-brand-light">
                    {faq.q}
                  </h4>
                  <p className="text-sm text-white/40 leading-relaxed">{faq.a}</p>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
}
