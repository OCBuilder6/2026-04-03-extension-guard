const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "free forever",
    description: "For individuals and tiny teams exploring browser hygiene.",
    features: [
      "Analyze up to 50 extensions/month",
      "Risk scoring & permission breakdown",
      "Basic verdict & recommendations",
      "1 user",
    ],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Team",
    price: "$12",
    period: "per user / month",
    description: "For security-conscious teams managing 10–500 employee devices.",
    features: [
      "Unlimited extension analysis",
      "Org-wide extension inventory",
      "Real-time risk dashboard",
      "Slack & email alerts",
      "Policy enforcement & blocklists",
      "Up to 500 managed devices",
      "SOC 2 compliance reports",
    ],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "billed annually",
    description: "For large organizations with advanced compliance and MDM needs.",
    features: [
      "Everything in Team",
      "Unlimited managed devices",
      "SAML SSO & SCIM provisioning",
      "MDM/UEM integration (Jamf, Intune)",
      "Custom risk policies",
      "Dedicated security engineer",
      "SLA & priority support",
      "HIPAA BAA available",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-zinc-500">Start free. Scale as you grow.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.highlight
                  ? "border-rose-200 bg-rose-50 relative"
                  : "border-zinc-200 bg-white"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-rose-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-zinc-900 mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold text-zinc-900">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-sm text-zinc-400">{plan.period}</span>
                  )}
                </div>
                {plan.price === "Custom" && (
                  <p className="text-sm text-zinc-400">{plan.period}</p>
                )}
                <p className="text-sm text-zinc-500 mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-zinc-600">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-xl py-3 text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? "bg-rose-500 text-white hover:bg-rose-600"
                    : "border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
