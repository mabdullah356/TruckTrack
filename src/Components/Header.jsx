import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Bell,
  ClipboardList,
  Gavel,
  LayoutDashboard,
  Menu,
  Phone,
  Truck,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Fleet', path: '/trucks', icon: Truck },
  { label: 'Biddings', path: '/biddings', icon: Gavel },
  { label: 'Records', path: '/records', icon: ClipboardList },
  { label: 'Drivers', path: '/drivers', icon: Truck },
]

function Header() {
  const location = useLocation()
  const [menuPath, setMenuPath] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const isMenuOpen = menuPath === location.pathname
  const closeMenu = () => setMenuPath(null)
  const toggleMenu = () =>
    setMenuPath((current) => (current === location.pathname ? null : location.pathname))

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setIsScrolled(window.scrollY > 12)
    }

    const handleScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frame !== 0) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="sticky top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-7xl">
      <div
        className={`glass-surface glass-header rounded-[26px] px-2.5 transition-[padding,box-shadow] duration-300 ease-out sm:px-3 ${
          isScrolled ? 'py-1.5' : 'py-2.5'
        }`}
      >
        <div className="flex h-12 items-center justify-between gap-3">
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <span className="glass-chip grid h-10 w-10 place-items-center rounded-[14px] text-amber-600 transition-transform duration-300 group-hover:-rotate-6">
              <Truck className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-base">
                Truck<span className="text-amber-500">Track</span>
              </span>
              <span className="hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:block">
                Fleet &amp; Bidding
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {navItems.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `glass-chip glass-chip--muted flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 ${
                    isActive ? 'glass-chip--active text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              aria-label="Notifications"
              className="glass-chip relative grid h-10 w-10 place-items-center rounded-full text-slate-600 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white/90" />
            </button>
            <Link
              to="/biddings/new"
              className="glass-cta inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-bold text-amber-950 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Post a Bid
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              aria-label="Account menu"
              className="glass-avatar grid h-10 w-10 place-items-center rounded-full text-xs font-bold tracking-wide text-white transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              TT
            </button>
          </div>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMenu}
            className="glass-chip grid h-10 w-10 place-items-center rounded-[14px] text-slate-700 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 lg:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="glass-surface glass-panel mt-2 px-3 pb-3 pt-2 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `glass-chip glass-chip--muted flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 ${
                    isActive ? 'glass-chip--active text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            ))}

            <Link
              to="/biddings/new"
              onClick={closeMenu}
              className="glass-cta mt-3 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-amber-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Post a Bid
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href="tel:+15550142000"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70"
            >
              <Phone className="h-4 w-4" />
              +1 (555) 014-2000
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
