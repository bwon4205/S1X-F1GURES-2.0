import { motion } from "motion/react";
import { ChevronRight, ArrowUpRight, TrendingUp, ShieldCheck, Zap, BarChart3, Globe } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { PRICING, MMM_MODELS, DISCORD_LINK } from "@/src/constants";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <MMMShowcase />
      <LearningFeatures />
      <WhyTradersFail />
      <Pricing />
      <Testimonials />
      <ProcessRoadmap />
      <Founder />
      <FAQSection />
      <FinalCTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-brand/5 blur-[120px] rounded-full" />
        
        {/* Animated Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      <div className="section-container relative z-10 grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/20 border border-brand/30 text-xs font-bold tracking-[0.2em] text-brand-light mb-8 uppercase"
          >
            <Zap className="w-3 h-3 fill-current" /> Institutional Futures Mentorship
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8"
          >
            Master The <span className="text-brand">4 Money Maker</span> Models.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-secondary max-w-2xl mb-12"
          >
            Trade futures with the precision of a professional. Join S1X F1GURES to master proprietary MMM systems designed for consistent, structured execution.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a 
              href={DISCORD_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary group"
            >
              Join Community
            </a>
            <a href={PRICING.MONTHLY.link} className="btn-secondary group">
              Join Monthly <span className="text-white/40 ml-2 group-hover:text-white transition-colors">{PRICING.MONTHLY.price}</span>
            </a>
            <a href={PRICING.LIFETIME.link} className="btn-secondary group">
              Lifetime Mentorship <span className="text-white/40 ml-2 group-hover:text-white transition-colors">{PRICING.LIFETIME.price}</span>
            </a>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center lg:justify-start gap-8 items-center border-t border-white/5 pt-12"
          >
             <div className="flex flex-col">
              <span className="text-2xl font-display font-bold">4.9/5</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Rating</span>
             </div>
             <div className="w-px h-10 bg-white/5 hidden sm:block" />
             <div className="flex flex-col">
              <span className="text-2xl font-display font-bold">24/7</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">Access</span>
             </div>
          </motion.div>
        </div>

        {/* Dashboard Placeholder Graphic */}
        <div className="hidden xl:block xl:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-0.5 bg-brand/30 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass-panel p-8 rounded-lg border border-white/10 shadow-2xl overflow-hidden aspect-[4/5] flex flex-col gap-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] font-bold tracking-[0.2em] text-white/20 uppercase">Institutional Terminal</div>
              </div>

              <div className="flex-grow flex flex-col gap-6">
                 {/* Mock Chart Lines */}
                 <div className="h-48 w-full bg-panel-light rounded border border-white/5 relative overflow-hidden p-6">
                    <div className="absolute top-0 right-0 p-4 flex gap-4">
                      <div className="w-20 h-4 bg-emerald-500/10 rounded border border-emerald-500/20" />
                      <div className="w-20 h-4 bg-brand/20 rounded border border-brand/40" />
                    </div>
                    <svg className="w-full h-full text-emerald-500/40" viewBox="0 0 400 100" preserveAspectRatio="none">
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d="M0 80 Q 50 20, 100 70 T 200 40 T 300 80 T 400 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                 </div>

                 {/* Mock Positions */}
                 <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex justify-between items-center p-4 bg-white/5 border border-white/5 rounded">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-2 h-8 rounded-full", i === 1 ? "bg-emerald-500" : "bg-white/10")} />
                          <div>
                            <div className="text-[10px] font-bold tracking-widest uppercase">ES Futures</div>
                            <div className="text-[9px] text-white/40 uppercase">MMM #{i} Model Execution</div>
                          </div>
                        </div>
                        <div className={cn("text-xs font-mono font-bold", i === 1 ? "text-emerald-500" : "text-white/20")}>
                          {i === 1 ? "+$2,450.00" : "PENDING"}
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Floating Element */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-12 p-6 glass-panel border-brand/30 shadow-2xl flex items-center gap-4"
              >
                 <div className="p-3 bg-brand/20 rounded border border-brand/30">
                    <TrendingUp className="w-6 h-6 text-brand-light" />
                 </div>
                 <div>
                    <div className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Consistency Index</div>
                    <div className="text-xl font-display font-bold">94.2%</div>
                 </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MMMShowcase() {
  return (
    <section className="bg-panel/50 py-32 border-y border-white/5 scroll-m-20" id="strategy">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Proprietary Framework</h2>
            <h3 className="text-4xl md:text-6xl font-bold leading-tight uppercase">The 4 Money Maker Models</h3>
            <p className="text-secondary mt-6 text-lg">
              Our mentorship is centered around these four high-probability execution systems. Each one provides a repeatable edge for various market conditions.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {MMM_MODELS.map((model, idx) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group p-10 glass-panel border border-white/5 hover:border-brand/40 transition-all duration-500 flex flex-col gap-8 premium-glow"
            >
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 bg-brand/20 border border-brand/30 flex items-center justify-center rounded-sm text-brand-light font-display text-2xl font-bold">
                  0{model.id}
                </div>
              </div>

              <div>
                <h4 className="text-2xl font-bold mb-4 uppercase tracking-tight">{model.title}</h4>
                <p className="text-white/50 text-sm mb-8 leading-relaxed">{model.description}</p>
                
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/5">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block mb-2">Primary Purpose</span>
                    <span className="text-xs font-medium text-white/80">{model.purpose}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold block mb-2">Ideal Conditions</span>
                    <span className="text-xs font-medium text-white/80">{model.conditions}</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                {model.highlights.map(tag => (
                  <span key={tag} className="text-[9px] px-3 py-1 bg-white/5 border border-white/10 text-white/40 uppercase tracking-widest font-bold rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningFeatures() {
  const features = [
    { title: "The 4 MMM Systems", icon: Zap, desc: "Detailed breakdown of our proprietary high-probability setup models." },
    { title: "ICT Concepts", icon: ShieldCheck, desc: "Master institutional order flow, liquidity, and fair value gaps." },
    { title: "Psychology Systems", icon: BarChart3, desc: "Deconstruct the mental hurdles that stop traders from scaling." },
    { title: "Futures Execution", icon: TrendingUp, desc: "Specific guides for trading ES, NQ, and other major futures indices." },
    { title: "Risk Management", icon: ShieldCheck, desc: "Advanced systems to preserve capital and survive bad streaks." },
    { title: "Session Timing", icon: Globe, desc: "Understand exactly when to be at the desk and when to walk away." },
  ];

  return (
    <section className="py-32 bg-background">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Comprehensive Curriculum</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase">What Our Members Learn</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="p-8 border border-white/5 hover:bg-white/5 transition-all duration-300 group"
            >
              <f.icon className="w-8 h-8 text-brand-light mb-6 opacity-40 group-hover:opacity-100 transition-opacity" />
              <h4 className="text-lg font-bold uppercase tracking-widest mb-4">{f.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyTradersFail() {
  const failures = [
    "Emotional Decision Making",
    "Lack of Repeating Systems",
    "Poor Risk Management",
    "Overtrading Out of Boredom",
    "No Session Specific Bias",
    "Chasing the Next 'Magic' Indicator"
  ];

  return (
    <section className="py-32 bg-brand/5 border-y border-white/5">
      <div className="section-container grid lg:grid-cols-2 gap-24 items-center">
        <div>
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Reality Check</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase mb-8">Why 90% Of Traders <span className="text-red-500/80">Fail</span> Within Two Years.</h3>
          <p className="text-secondary mb-12">
            The market isn't your enemy—your lack of structure is. Most traders operate in a state of constant gambling, hoping for a win rather than executing a model.
          </p>

          <div className="space-y-4">
            {failures.map(f => (
              <div key={f} className="flex items-center gap-4 text-white/50 text-sm font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="p-12 glass-panel border-emerald-500/20 bg-emerald-500/5 relative">
          <div className="absolute top-0 right-0 p-4">
             <div className="px-3 py-1 bg-emerald-500 text-white text-[8px] font-bold tracking-[0.2em] uppercase">The S1X Solution</div>
          </div>
          <h4 className="text-2xl font-bold uppercase mb-8 text-emerald-500">The MMM Framework</h4>
          <p className="text-white/80 mb-10 leading-relaxed">
            S1X F1GURES solves inconsistency by stripping away the noise. We give you 4 repeatable models, a strict session timing guide, and a risk management system that works.
          </p>
          
          <ul className="space-y-6">
            <li className="flex items-start gap-4">
              <div className="p-1 bg-emerald-500/20 rounded border border-emerald-500/40 mt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <div className="font-bold uppercase tracking-widest text-xs mb-1">Repeatable Execution</div>
                <p className="text-xs text-white/40">Models that look the same every single time.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="p-1 bg-emerald-500/20 rounded border border-emerald-500/40 mt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <div className="font-bold uppercase tracking-widest text-xs mb-1">Mental Resilience</div>
                <p className="text-xs text-white/40">Psychology built on data, not hope.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-32 scroll-m-20" id="mentorship">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Join The Elite</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase mb-6">Mentorship Tiers</h3>
          <p className="text-secondary">Simple pricing for serious traders. Choose the tier that fits your journey.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly */}
          <div className="p-12 glass-panel border border-white/5 flex flex-col group relative overflow-hidden">
             <div className="mb-12">
               <h4 className="text-lg font-bold uppercase tracking-[0.2em] mb-2">{PRICING.MONTHLY.title}</h4>
               <p className="text-white/40 text-xs uppercase tracking-widest">{PRICING.MONTHLY.description}</p>
             </div>
             
             <div className="mb-12 flex items-baseline gap-2">
               <span className="text-6xl font-display font-bold">{PRICING.MONTHLY.price}</span>
               <span className="text-white/40 uppercase tracking-widest text-xs">{PRICING.MONTHLY.period}</span>
             </div>

             <ul className="space-y-4 mb-12 flex-grow">
               {[
                "Access to all 4 MMM Systems",
                "Educational Video Library",
                "Members-Only Community",
                "Institutional Market Updates",
                "Advanced Psychology Systems"
               ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/60">
                   <div className="w-1.5 h-1.5 bg-brand rounded-full" />
                   {item}
                </li>
               ))}
             </ul>

             <a href={PRICING.MONTHLY.link} className="btn-secondary w-full group py-6">
                Join Monthly <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
             </a>
          </div>

          {/* Lifetime */}
          <div className="p-12 glass-panel border-brand/40 bg-brand/10 flex flex-col relative premium-glow shadow-[0_0_50px_rgba(25,40,65,0.2)]">
             <div className="absolute top-0 right-0 p-4">
                <div className="px-3 py-1 bg-brand text-white text-[8px] font-bold tracking-[0.2em] uppercase rounded-sm">Best Value / Most Popular</div>
             </div>
             
             <div className="mb-12">
               <h4 className="text-lg font-bold uppercase tracking-[0.2em] mb-2">{PRICING.LIFETIME.title}</h4>
               <p className="text-brand-light text-xs uppercase tracking-widest">{PRICING.LIFETIME.description}</p>
             </div>
             
             <div className="mb-12 flex items-baseline gap-2">
               <span className="text-6xl font-display font-bold">{PRICING.LIFETIME.price}</span>
               <span className="text-white/40 uppercase tracking-widest text-xs">FOREVER</span>
             </div>

             <ul className="space-y-4 mb-12 flex-grow">
               {[
                "Everything in Monthly",
                "One-Time Payment, Lifetime Access",
                "Guaranteed Future MMM Updates",
                "Priority Member Status",
                "Exclusive Advanced Modules"
               ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-white/80">
                   <div className="w-1.5 h-1.5 bg-brand-light rounded-full" />
                   {item}
                </li>
               ))}
             </ul>

             <a href={PRICING.LIFETIME.link} className="btn-primary w-full group py-6">
                Get Lifetime Access <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
             </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-32 bg-panel/30 border-y border-white/5 scroll-m-20" id="results">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Proven Success</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase">Member Transformations</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
           {[
             { name: "NicoTrades", role: "Lifetime Member", quote: "The MMM systems changed how I see the market. I used to be erratic, but now I wait for my specific setup. S1X F1GURES is easily the best investment I've made." },
             { name: "Lexi", role: "Lifetime Member", quote: "Institutional structure is exactly what I was missing. The precision models are game changers for futures execution." },
             { name: "Jason", role: "Lifetime Member", quote: "Stop guessing, start executing. This mentorship provides a roadmap that actually works across NQ and ES sessions." }
           ].map((testimonial, i) => (
             <div key={i} className="p-8 border border-white/5 glass-panel">
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Zap key={s} className="w-3 h-3 text-emerald-500 fill-current" />)}
                </div>
                <p className="text-sm text-white/60 mb-8 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-white/5 rounded-full" />
                   <div>
                      <div className="text-xs font-bold uppercase tracking-widest">{testimonial.name}</div>
                      <div className="text-[9px] text-white/40 uppercase">{testimonial.role}</div>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

function ProcessRoadmap() {
  const steps = [
    { title: "Foundations", desc: "Understand institutional flow and order blocks." },
    { title: "MMM Systems", desc: "Master the 4 Money Maker Models and setups." },
    { title: "Execution", desc: "Live session application and discipline building." },
    { title: "Scale", desc: "Risk parameter adjustments and funding journeys." },
  ];

  return (
    <section className="py-32 bg-background">
      <div className="section-container">
        <div className="max-w-2xl mb-24">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Your Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase">The Path To Discipline</h3>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 hidden lg:block -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-6"
              >
                <div className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-display font-bold shadow-[0_0_20px_rgba(25,40,65,0.4)]">
                   {i + 1}
                </div>
                <div>
                   <h4 className="text-lg font-bold uppercase tracking-widest mb-2">{step.title}</h4>
                   <p className="text-sm text-white/40 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="py-32 bg-panel/20 border-y border-white/5 scroll-m-20" id="about">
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
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    { q: "Is this beginner friendly?", a: "The mentorship covers everything from the foundations to advanced execution. While some basic knowledge helps, we teach you everything needed to understand the MMM systems." },
    { q: "What markets do you trade?", a: "We primarily focus on US Futures (ES/NQ) but the concepts (MMM) are applicable to any liquid asset, including Forex and Crypto." },
    { q: "Can I cancel monthly anytime?", a: "Yes. Our monthly membership is on a recurring basis but you can cancel via Whop at any time with no long-term commitment." },
    { q: "How long do I have access to Lifetime?", a: "As the name suggests, Lifetime access is a one-time payment for permanent access to the current and future educational content." }
  ];

  return (
    <section className="py-32 scroll-m-20" id="faq">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-6">Intelligence Base</h2>
          <h3 className="text-4xl md:text-5xl font-bold uppercase">Frequently Asked</h3>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-white/5 bg-panel-light p-8 group">
              <h4 className="text-md font-bold uppercase tracking-widest mb-4 flex justify-between items-center group-hover:text-brand-light transition-colors">
                {faq.q} <ChevronRight className="w-4 h-4 opacity-20" />
              </h4>
              <p className="text-sm text-white/40 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-48 relative overflow-hidden bg-brand">
       {/* Background Noise/Graphic */}
       <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 to-transparent scale-150" />
       </div>

       <div className="section-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-5xl md:text-8xl font-bold uppercase mb-12 tracking-tighter max-w-4xl leading-[0.85]">
               Your Trading Transformation Starts Now.
            </h2>
            <p className="text-xl text-white/70 mb-16 max-w-2xl font-light">
              Stop guessing. Start executing. Join S1X F1GURES and gain access to the institutional models that build consistency.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto justify-center">
                <a 
                  href={DISCORD_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-primary bg-white text-brand hover:bg-white/90 px-12 py-6 text-sm"
                >
                   Join Community
                </a>
                <a href={PRICING.MONTHLY.link} className="btn-secondary border-white/20 hover:bg-white/10 px-12 py-6 text-sm">
                   Join Monthly - {PRICING.MONTHLY.price}
                </a>
                <a href={PRICING.LIFETIME.link} className="btn-secondary border-white/20 hover:bg-white/10 px-12 py-6 text-sm">
                   Lifetime Mentorship - {PRICING.LIFETIME.price}
                </a>
            </div>
          </motion.div>
       </div>
    </section>
  );
}
