import { Mail, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-panel relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">Contact</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            Have questions about the mentorship? Get in touch with our team.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="section-container grid lg:grid-cols-2 gap-24">
           <div>
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-light mb-8">Get In Touch</h2>
              <h3 className="text-4xl font-bold uppercase mb-12">We are here to help you scale.</h3>
              
              <div className="space-y-12">
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                       <Mail className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                       <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Email Support</h4>
                       <p className="text-sm text-white/50 mb-2">Our team responds within 24 hours.</p>
                       <a href="mailto:s1xf1gures@gmail.com" className="text-brand-light text-sm font-bold">s1xf1gures@gmail.com</a>
                    </div>
                 </div>

                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/5 border border-white/5 flex items-center justify-center shrink-0">
                       <MessageSquare className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                       <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Community Discord</h4>
                       <p className="text-sm text-white/50 mb-2">Active support for all members.</p>
                       <span className="text-white/40 text-sm font-bold uppercase tracking-widest">Available to active members</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="glass-panel p-12 border border-white/5">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Full Name</label>
                       <input type="text" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-light transition-colors outline-none text-sm" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Email Address</label>
                       <input type="email" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-light transition-colors outline-none text-sm" placeholder="john@example.com" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Subject</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-light transition-colors outline-none text-sm" placeholder="Mentorship Inquiry" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Message</label>
                    <textarea rows={6} className="w-full bg-white/5 border border-white/10 p-4 focus:border-brand-light transition-colors outline-none text-sm resize-none" placeholder="How can we help?"></textarea>
                 </div>
                 <button className="btn-primary w-full py-6">
                    Send Message <Send className="w-4 h-4 ml-2" />
                 </button>
              </form>
           </div>
        </div>
      </section>
    </div>
  );
}
