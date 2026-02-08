import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, Zap } from 'lucide-react'
import { NAV_LINKS, COMPANY } from '../data/siteData'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-brand-navy text-white/80 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone size={13} />
              <span>{COMPANY.phone}</span>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail size={13} />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="text-white/60">
            ISO 9001:2015 Certified | BIS Approved Products
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-brand-green flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-brand-navy tracking-tight">
                  Green Power Tech
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path || 
                  (link.path !== '/' && location.pathname.startsWith(link.path))
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-brand-green bg-brand-green/5'
                        : 'text-brand-slate hover:text-brand-green hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
              >
                Get Best Price
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded-lg text-brand-slate hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-brand-green bg-brand-green/5'
                        : 'text-brand-slate hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center bg-brand-green text-white px-5 py-3 rounded-lg text-sm font-semibold mt-3"
              >
                Get Best Price
              </Link>
            </div>
            <div className="px-4 py-3 border-t border-gray-100 flex flex-col gap-2 text-sm text-brand-muted">
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2">
                <Phone size={14} />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2">
                <Mail size={14} />
                {COMPANY.email}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
