export default function Terms() {
  return (
    <div className="pb-32">
      <section className="py-24 border-b border-white/5 bg-panel relative overflow-hidden">
        <div className="section-container">
          <h1 className="text-5xl md:text-8xl font-bold uppercase mb-8">Terms & Disclaimer</h1>
          <p className="text-secondary text-xl max-w-2xl leading-relaxed">
            Please read these terms and risk disclosures carefully before using our platform.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="section-container max-w-4xl">
           <div className="prose prose-invert max-w-none space-y-16">
              <div id="disclaimer" className="scroll-m-20">
                 <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-light mb-8">1. Risk Disclosure</h2>
                 <div className="space-y-6 text-white/50 text-sm leading-loose">
                    <p>
                      Trading futures, options, and forex involves substantial risk and is not for every investor. An investor could potentially lose all or more than the initial investment. Risk capital is money that can be lost without jeopardizing ones’ financial security or life style. Only risk capital should be used for trading and only those with sufficient risk capital should consider trading.
                    </p>
                    <p>
                      Past performance is not necessarily indicative of future results. No representation is being made that any account will or is likely to achieve profits or losses similar to those shown.
                    </p>
                 </div>
              </div>

              <div id="educational" className="scroll-m-20">
                 <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-light mb-8">2. Educational Purposes Only</h2>
                 <div className="space-y-6 text-white/50 text-sm leading-loose">
                    <p>
                      All content provided by S1X F1GURES, including but not limited to the MMM systems, video modules, and community discussions, is for educational and informational purposes only and should not be construed as financial advice.
                    </p>
                    <p>
                      The owner of S1X F1GURES is not a licensed financial advisor, broker-dealer, or investment advisor. You should consult with a qualified financial professional before making any financial decisions.
                    </p>
                 </div>
              </div>

              <div id="refunds" className="scroll-m-20">
                 <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-light mb-8">3. No Refund Policy</h2>
                 <div className="space-y-6 text-white/50 text-sm leading-loose">
                    <p>
                      Due to the digital nature of the content and the immediate access provided upon purchase, S1X F1GURES maintains a strict no-refund policy for both Monthly and Lifetime memberships. By purchasing, you acknowledge and agree to these terms.
                    </p>
                 </div>
              </div>

              <div id="terms" className="scroll-m-20">
                 <h2 className="text-2xl font-bold uppercase tracking-widest text-brand-light mb-8">4. Terms of Service</h2>
                 <div className="space-y-6 text-white/50 text-sm leading-loose">
                    <p>
                      By accessing S1X F1GURES, you agree to comply with and be bound by these terms. We reserve the right to modify these terms at any time without prior notice.
                    </p>
                    <p>
                      Sharing of account credentials or educational content with non-members is strictly prohibited and results in immediate termination of access without refund.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
