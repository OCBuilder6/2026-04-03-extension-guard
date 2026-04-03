"use client";
import { useState } from "react";

interface AnalysisResult {
  name: string;
  publisher: string;
  users: string;
  version: string;
  permissions: string[];
  riskFactors: string[];
  riskLevel: "low" | "medium" | "high" | "critical";
  riskLabel: string;
  riskColor: string;
  riskScore: number;
  verdict: string;
  recommendedAction: string;
}

const SUGGESTIONS = ["Grammarly", "Honey", "MetaMask", "LastPass", "uBlock", "React DevTools"];

const riskColorMap = {
  green: {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-700",
    badge: "bg-green-100 text-green-800",
    bar: "bg-green-500",
    icon: "text-green-500",
  },
  amber: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-700",
    badge: "bg-amber-100 text-amber-800",
    bar: "bg-amber-500",
    icon: "text-amber-500",
  },
  orange: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-700",
    badge: "bg-orange-100 text-orange-800",
    bar: "bg-orange-500",
    icon: "text-orange-500",
  },
  red: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-700",
    badge: "bg-red-100 text-red-800",
    bar: "bg-red-500",
    icon: "text-red-500",
  },
};

export default function Demo() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  async function analyze(name: string) {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ extensionName: name }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  const colors = result ? riskColorMap[result.riskColor as keyof typeof riskColorMap] || riskColorMap.green : null;

  return (
    <section id="demo" className="py-24 px-6 bg-zinc-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Try the risk analyzer
          </h2>
          <p className="text-lg text-zinc-500">
            Enter any browser extension name to get an instant risk assessment.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-8">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && query.trim() && analyze(query.trim())}
              placeholder="Extension name (e.g., Grammarly, Honey, MetaMask)"
              className="flex-1 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-800 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
            />
            <button
              onClick={() => query.trim() && analyze(query.trim())}
              disabled={loading || !query.trim()}
              className="bg-rose-500 text-white rounded-xl px-6 py-3 text-sm font-semibold hover:bg-rose-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analyzing
                </span>
              ) : (
                "Analyze"
              )}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-zinc-400">Try:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => { setQuery(s); analyze(s); }}
                className="text-xs bg-zinc-100 hover:bg-zinc-200 text-zinc-600 rounded-lg px-3 py-1 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
              {error}
            </div>
          )}

          {result && colors && (
            <div className="mt-8 space-y-6">
              {/* Risk score header */}
              <div className={`rounded-xl border p-6 ${colors.bg} ${colors.border}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900">{result.name}</h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      {result.publisher !== "Unknown" ? `by ${result.publisher}` : "Unknown publisher"}{" "}
                      {result.users !== "Unknown" && `· ${result.users} users`}
                    </p>
                  </div>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${colors.badge}`}>
                    {result.riskLabel}
                  </span>
                </div>

                {/* Score bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Risk Score</span>
                    <span className={`font-bold text-lg ${colors.text}`}>{result.riskScore}/100</span>
                  </div>
                  <div className="h-3 bg-white/60 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${colors.bar}`}
                      style={{ width: `${result.riskScore}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h4 className="text-sm font-semibold text-zinc-700 mb-3">Permissions Requested</h4>
                <ul className="space-y-2">
                  {result.permissions.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-zinc-600">
                      <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risk factors */}
              {result.riskFactors.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-zinc-700 mb-3">Risk Factors Detected</h4>
                  <ul className="space-y-2">
                    {result.riskFactors.map((f, i) => (
                      <li key={i} className={`flex items-start gap-2 text-sm ${colors.text}`}>
                        <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${colors.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verdict */}
              <div className="bg-zinc-50 rounded-xl p-5 border border-zinc-100">
                <h4 className="text-sm font-semibold text-zinc-700 mb-2">Security Verdict</h4>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">{result.verdict}</p>
                <div className={`flex items-center gap-2 text-sm font-semibold ${colors.text}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Recommended Action: {result.recommendedAction}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
