import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { NAV_LINKS, COMPANY } from '../data/siteData'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-brand-navy text-white/70 text-xs hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone size={11} />
              {COMPANY.phone}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail size={11} />
              {COMPANY.email}
            </a>
          </div>
          <span className="text-white/40">
            Authorized Microtek Channel Partner
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img
                src={COMPANY.logo}
                alt={COMPANY.name}
                className="h-8 w-auto"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                  const fallback = target.nextElementSibling as HTMLElement
                  if (fallback) fallback.style.display = 'block'
                }}
              />
              <span
                className="text-base font-bold text-brand-navy tracking-tight hidden"
                style={{ display: 'none' }}
              >
                Satyajan
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => {
                const isActive =
                  location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path))
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-2 rounded text-sm transition-colors ${
                      isActive
                        ? 'text-brand-green font-semibold'
                        : 'text-brand-slate hover:text-brand-green'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 bg-brand-green text-white px-4 py-2 rounded text-sm font-semibold hover:bg-brand-green-dark transition-colors"
              >
                <Phone size={14} />
                WhatsApp
              </a>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 rounded text-brand-slate hover:bg-gray-100 transition-colors"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-2 space-y-0.5">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname === link.path
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded text-sm transition-colors ${
                      isActive
                        ? 'text-brand-green font-semibold bg-brand-green/5'
                        : 'text-brand-slate hover:bg-gray-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-brand-green text-white px-4 py-2.5 rounded text-sm font-semibold mt-2"
              >
                WhatsApp Us
              </a>
            </div>
            <div className="px-4 py-3 border-t border-gray-100 flex flex-col gap-1.5 text-xs text-brand-muted">
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2">
                <Phone size={12} />
                {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2">
                <Mail size={12} />
                {COMPANY.email}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
