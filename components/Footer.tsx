export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-rose-500 rounded-md flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <span className="font-semibold text-zinc-800">ExtensionGuard</span>
          <span className="text-zinc-300 mx-2">·</span>
          <span className="text-sm text-zinc-400">© 2026 RichF Labs. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-zinc-400">
          <a href="#" className="hover:text-zinc-600 transition-colors">Privacy</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Security</a>
          <a href="#" className="hover:text-zinc-600 transition-colors">Docs</a>
        </div>
      </div>
    </footer>
  );
}
