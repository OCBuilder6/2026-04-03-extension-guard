export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-rose-700 font-medium">Browser extension surveillance is now mainstream</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-zinc-900 leading-tight tracking-tight mb-6">
          Every extension in your<br />
          <span className="text-rose-500">company browser</span> is a<br />
          security decision.
        </h1>

        <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Browser extensions see everything — passwords, session tokens, sensitive documents.
          ExtensionGuard audits every extension across your organization, scores risk, and
          blocks threats before data walks out the door.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#demo" className="bg-rose-500 text-white rounded-xl px-8 py-4 text-base font-semibold hover:bg-rose-600 transition-colors">
            Analyze an extension free →
          </a>
          <button className="border border-zinc-200 text-zinc-700 rounded-xl px-8 py-4 text-base font-semibold hover:border-zinc-300 hover:bg-zinc-50 transition-colors">
            Book a demo
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto border-t border-zinc-100 pt-12">
          <div className="text-center">
            <p className="text-3xl font-bold text-zinc-900">83%</p>
            <p className="text-sm text-zinc-400 mt-1">of employees use browser extensions</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-zinc-900">1 in 5</p>
            <p className="text-sm text-zinc-400 mt-1">extensions request full page access</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-zinc-900">$4.9M</p>
            <p className="text-sm text-zinc-400 mt-1">avg cost of a data breach in 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}
