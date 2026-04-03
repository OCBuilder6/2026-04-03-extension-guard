"use client";
import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-rose-500 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="font-semibold text-zinc-900 text-lg tracking-tight">ExtensionGuard</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">How it works</a>
          <a href="#demo" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Try it free</a>
          <a href="#pricing" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Pricing</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors px-3 py-1.5">Sign in</button>
          <button className="text-sm bg-zinc-900 text-white rounded-lg px-4 py-2 hover:bg-zinc-700 transition-colors">
            Start free trial
          </button>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="space-y-1.5">
            <span className="block w-6 h-0.5 bg-zinc-600"></span>
            <span className="block w-6 h-0.5 bg-zinc-600"></span>
            <span className="block w-6 h-0.5 bg-zinc-600"></span>
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-zinc-100 px-6 py-4 space-y-4">
          <a href="#features" className="block text-sm text-zinc-600">Features</a>
          <a href="#how-it-works" className="block text-sm text-zinc-600">How it works</a>
          <a href="#demo" className="block text-sm text-zinc-600">Try it free</a>
          <a href="#pricing" className="block text-sm text-zinc-600">Pricing</a>
          <button className="w-full text-sm bg-zinc-900 text-white rounded-lg px-4 py-2">Start free trial</button>
        </div>
      )}
    </nav>
  );
}
