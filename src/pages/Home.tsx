import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Shield,
  Award,
  Users,
  Zap,
  ChevronRight,
  Phone,
  CheckCircle,
} from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { COMPANY, STATS, PRODUCT_CATEGORIES, SERVICES } from '../data/siteData'

function HeroSection() {
  return (
    <section className="relative bg-brand-navy overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-blue to-brand-navy" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-brand-green rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-brand-gold rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-sm text-white/80 mb-6">
              <Shield size={14} className="text-brand-green-light" />
              ISO 9001:2015 Certified Manufacturer
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
              Premium Power Equipment &{' '}
              <span className="text-brand-green-light">Energy Solutions</span>
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl">
              India's trusted manufacturer delivering cutting-edge inverters,
              batteries, UPS systems, and solar solutions to homes and businesses
              across the country.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
              >
                Get Best Price
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-white/15 transition-colors"
              >
                View Products
              </Link>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=700&q=80"
                alt="Solar panel installation"
                className="rounded-2xl shadow-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-5 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center">
                    <Award size={24} className="text-brand-green" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-brand-navy">15+</p>
                    <p className="text-xs text-brand-muted">Years of Excellence</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-5 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                    <Users size={24} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-brand-navy">500+</p>
                    <p className="text-xs text-brand-muted">Dealers Nationwide</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-brand-green mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-brand-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductsOverview() {
  return (
    <section className="py-20 md:py-28 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
              Our Product Range
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-4">
              Premium Power Equipment
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              Explore our comprehensive range of high-quality inverters, batteries,
              UPS systems, and solar products designed for reliability and performance.
            </p>
          </div>
        </FadeInSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_CATEGORIES.map((cat, i) => (
            <FadeInSection key={cat.slug} delay={i * 100}>
              <Link
                to={`/products/${cat.slug}`}
                className="group block bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-brand-green/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-brand-navy group-hover:text-brand-green transition-colors mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-brand-muted mb-3">{cat.subtitle}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-green">
                    View range
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection>
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-brand-navy text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-blue transition-colors"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeInSection>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80"
                alt="Manufacturing facility"
                className="rounded-2xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-brand-navy/20 to-transparent" />
            </div>
          </FadeInSection>

          <FadeInSection delay={150}>
            <div>
              <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                About Our Company
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-6">
                India's Trusted Manufacturer of Premium Power Solutions
              </h2>
              <p className="text-brand-muted leading-relaxed mb-8">
                {COMPANY.description}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  'ISO 9001:2015 Certified',
                  '500+ Authorized Dealers',
                  '15+ Years Experience',
                  'BIS Approved Products',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-brand-green shrink-0" />
                    <span className="text-sm text-brand-slate">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
              >
                Learn more about us
                <ArrowRight size={16} />
              </Link>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <FadeInSection>
          <div className="text-center mb-14">
            <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
              Our Services
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-4">
              Comprehensive Support
            </h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              From installation to maintenance, we provide end-to-end services to
              ensure your power systems operate at peak performance.
            </p>
          </div>
        </FadeInSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.slice(0, 3).map((service, i) => (
            <FadeInSection key={service.title} delay={i * 100}>
              <div className="bg-white rounded-xl p-7 border border-gray-100 hover:border-brand-green/20 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center mb-5">
                  <Zap size={22} className="text-brand-green" />
                </div>
                <h3 className="text-lg font-semibold text-brand-navy mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
            >
              View all services
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

function DealerCTA() {
  return (
    <section className="py-20 md:py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-brand-green rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-5">
            Join Our Trusted Dealer Network
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            Become an authorized dealer and grow your business with India's leading
            power solutions manufacturer. Access exclusive products, competitive
            margins, and dedicated support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
            >
              Become a Dealer
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-white/15 transition-colors"
            >
              <Phone size={16} />
              Call Us Now
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ProductsOverview />
      <AboutPreview />
      <ServicesPreview />
      <DealerCTA />
    </>
  )
}
