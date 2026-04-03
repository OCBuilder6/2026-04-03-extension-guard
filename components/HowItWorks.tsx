const steps = [
  {
    number: "01",
    title: "Deploy the lightweight agent",
    description:
      "A 2MB browser extension or MDM policy syncs extension inventory from all managed devices. Zero performance impact. Fully transparent to users.",
  },
  {
    number: "02",
    title: "We score every extension",
    description:
      "Our risk engine analyzes each extension across 12 dimensions: permissions, network access, publisher trust, version history, known CVEs, and more.",
  },
  {
    number: "03",
    title: "Set your policies",
    description:
      "Define acceptable risk thresholds. Approve trusted extensions. Block categories (password stealers, clipboard monitors, keyloggers). Enforce via MDM.",
  },
  {
    number: "04",
    title: "Monitor and respond",
    description:
      "Get a real-time dashboard of your extension risk posture. Receive alerts on new threats. Download compliance reports on demand.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Up and running in 15 minutes
          </h2>
          <p className="text-lg text-zinc-500">
            No complex integrations. No agent re-architecture. Just clarity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-12">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex-shrink-0">
                <span className="text-4xl font-bold text-rose-100">{step.number}</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-20 pt-12 border-t border-zinc-100">
          <p className="text-center text-sm text-zinc-400 mb-8 uppercase tracking-widest font-medium">
            Built for compliance-conscious teams
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center opacity-50">
            {["SOC 2 Type II", "ISO 27001", "HIPAA Ready", "GDPR Compliant", "Zero PII Collected"].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
                <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
