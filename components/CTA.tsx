export default function CTA() {
  return (
    <section className="py-24 px-6 bg-zinc-900">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Your browsers are the new perimeter.
        </h2>
        <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
          Firewalls can't see what's happening inside Chrome. ExtensionGuard can.
          Get complete visibility in 15 minutes — no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-rose-500 text-white rounded-xl px-8 py-4 text-base font-semibold hover:bg-rose-600 transition-colors">
            Start free trial — no CC needed
          </button>
          <button className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 text-base font-semibold hover:border-zinc-400 hover:text-white transition-colors">
            Schedule a demo
          </button>
        </div>
      </div>
    </section>
  );
}
