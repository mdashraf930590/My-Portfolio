import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] bg-grid-pattern flex items-center justify-center px-4">
      <div className="glass-panel rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 text-blue-600">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-600">
            Error 404
          </p>
          <h1 className="text-3xl font-bold text-slate-900">Page Not Found</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            The route you requested does not exist on Md Ashraf&apos;s portfolio.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:from-blue-500 hover:to-indigo-500 transition-all shadow-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}
