import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, Truck } from 'lucide-react'

function HomePage() {
  return (
    <main id="main-content" className="relative isolate overflow-hidden px-4 pb-24 pt-16 sm:px-6 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-amber-300/40 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-rose-300/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl">
        <div className="glass-surface rounded-[32px] p-8 sm:p-12">
          <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600">
            <Truck className="h-3.5 w-3.5 text-amber-600" />
            Fleet operations
          </span>

          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            Every truck, every bid, in one clear view.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            Track your fleet, manage biddings, and keep every record close at hand with a workspace built for the road.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/biddings/new"
              className="glass-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-amber-950 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Post a bid
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/trucks"
              className="glass-chip inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-700 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
            >
              <ClipboardList className="h-4 w-4" />
              View fleet
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default HomePage
