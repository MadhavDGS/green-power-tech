import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Phone,
  BadgeCheck,
  Calendar,
  Headphones,
  Tag,
  Truck,
  Wrench,
} from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { WHY_CHOOSE_US, COMPANY, TESTIMONIALS } from '../data/siteData'
import { Star } from 'lucide-react'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  badge: BadgeCheck,
  calendar: Calendar,
  headphones: Headphones,
  tag: Tag,
  truck: Truck,
  tool: Wrench,
}

export default function WhyChooseUs() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            Why Choose Us
          </h1>
          <p className="text-white/60 max-w-xl">
            Your trusted partner for reliable power solutions with unmatched
            service quality.
          </p>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((point, i) => {
              const Icon = ICON_MAP[point.icon] || BadgeCheck
              return (
                <FadeInSection key={point.title} delay={i * 60}>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-100 h-full">
                    <div className="w-10 h-10 bg-brand-green/10 rounded-md flex items-center justify-center mb-4">
                      <Icon size={20} className="text-brand-green" />
                    </div>
                    <h3 className="font-semibold text-brand-navy mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </FadeInSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-8">
            Customer Reviews
          </h2>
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
                      size={13}
                      className="text-yellow-500 fill-yellow-500"
                    />
                  ))}
                </div>
                <p className="text-sm text-brand-muted leading-relaxed mb-3">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="text-sm font-medium text-brand-navy">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dealer Network */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <FadeInSection>
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-5">
                  Join Our Dealer Network
                </h2>
                <p className="text-brand-muted leading-relaxed mb-6">
                  Become a part of India's fastest-growing energy solutions
                  network. We provide everything you need to build a successful
                  dealership.
                </p>
                <div className="space-y-2.5 mb-7">
                  {[
                    'Exclusive territory rights with competitive dealer margins',
                    'Complete product training and technical certification',
                    'Marketing support with promotional materials',
                    'Fast delivery and logistics support across India',
                    'Dedicated dealer support team for queries',
                    'Access to latest products and technologies',
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-2">
                      <BadgeCheck
                        size={15}
                        className="text-brand-green shrink-0 mt-0.5"
                      />
                      <span className="text-sm text-brand-slate">{point}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-brand-green-dark transition-colors"
                >
                  Apply Now
                  <ArrowRight size={15} />
                </Link>
              </div>
            </FadeInSection>
            <FadeInSection delay={100}>
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&q=80"
                alt="Dealer partnership"
                className="rounded-xl w-full aspect-[4/3] object-cover"
              />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-3">
            Have questions?
          </h2>
          <p className="text-white/60 mb-6">
            Our team is here to help. Reach out for a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-brand-green-dark transition-colors"
            >
              Contact Us
              <ArrowRight size={15} />
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-white/15 transition-colors"
            >
              <Phone size={15} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
