import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Phone, Star, ChevronDown } from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import {
  COMPANY,
  STATS,
  PRODUCT_CATEGORIES,
  SERVICES,
  TESTIMONIALS,
  FAQS,
} from '../data/siteData'
import { useState } from 'react'

function HeroSection() {
  return (
    <section className="bg-brand-navy">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-green-light text-sm font-medium mb-4">
              Authorized Microtek Channel Partner
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-[3.4rem] font-display font-bold text-white leading-tight mb-5">
              Power Your Future with Clean Solar Energy
            </h1>
            <p className="text-white/60 leading-relaxed mb-8 max-w-lg">
              Save up to 80% on electricity bills. Inverters, batteries, UPS
              systems, and complete solar solutions for homes and businesses
              across India.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-brand-green-dark transition-colors"
              >
                Book Free Consultation
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-white/15 transition-colors"
              >
                Browse Products
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/40">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src="https://satyajan.com/images/hero/homepagesolar.jpeg"
              alt="Solar panel installation by Satyajan Energy Solutions"
              className="rounded-xl w-full aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductsOverview() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-3">
            Products &amp; Services
          </h2>
          <p className="text-brand-muted max-w-xl">
            Comprehensive range of power solutions backed by Microtek quality
            and our expert support.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}`}
              className="group block bg-gray-50 rounded-lg overflow-hidden border border-gray-100 hover:border-brand-green/30 hover:shadow-md transition-all"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-brand-navy group-hover:text-brand-green transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-brand-muted mt-1 line-clamp-1">
                  {cat.subtitle}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-green mt-3">
                  View range
                  <ChevronRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <FadeInSection>
            <img
              src="https://satyajan.com/images/faqs/homeimagefaq.jpeg"
              alt="Satyajan Energy Solutions office"
              className="rounded-xl w-full aspect-[4/3] object-cover"
            />
          </FadeInSection>
          <div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-4">
              About Satyajan Energy Solutions
            </h2>
            <p className="text-brand-muted leading-relaxed mb-4">
              {COMPANY.description}
            </p>
            <p className="text-brand-muted leading-relaxed mb-6">
              With years of experience and a commitment to quality, we deliver
              energy-efficient and future-ready solutions. Our team provides fast
              delivery, expert installation, and strong after-sales support.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white rounded-md p-3 border border-gray-100">
                <p className="text-lg font-bold text-brand-navy">Since {COMPANY.established}</p>
                <p className="text-xs text-brand-muted">Established</p>
              </div>
              <div className="bg-white rounded-md p-3 border border-gray-100">
                <p className="text-lg font-bold text-brand-navy">Hyderabad</p>
                <p className="text-xs text-brand-muted">Headquarters</p>
              </div>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-green-dark transition-colors"
            >
              Read more about us
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ServicesPreview() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-3">
            What We Do
          </h2>
          <p className="text-brand-muted max-w-xl">
            From solar installations to power backup, we handle it all.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.slice(0, 3).map((service) => (
            <div
              key={service.title}
              className="bg-gray-50 rounded-lg p-6 border border-gray-100"
            >
              <h3 className="font-semibold text-brand-navy mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-green-dark transition-colors"
          >
            All services
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-3">
            What Our Clients Say
          </h2>
          <p className="text-brand-muted">
            Real experiences from satisfied customers across India.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-lg p-6 border border-gray-100"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>
              <p className="text-sm text-brand-muted leading-relaxed mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <p className="text-sm font-semibold text-brand-navy">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-3">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-100 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="text-sm font-medium text-brand-navy pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-brand-muted shrink-0 transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-4 py-3 bg-white">
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DealerCTA() {
  return (
    <section className="py-16 bg-brand-navy">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
          Join Our Dealer Network
        </h2>
        <p className="text-white/60 max-w-xl mx-auto mb-8">
          Become a part of India's growing energy solutions network. Exclusive
          territory rights, competitive margins, and full product training.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-brand-green-dark transition-colors"
          >
            Become a Dealer
            <ArrowRight size={15} />
          </Link>
          <a
            href={`https://wa.me/${COMPANY.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-white/15 transition-colors"
          >
            <Phone size={15} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsOverview />
      <AboutPreview />
      <ServicesPreview />
      <TestimonialsSection />
      <FAQSection />
      <DealerCTA />
    </>
  )
}
