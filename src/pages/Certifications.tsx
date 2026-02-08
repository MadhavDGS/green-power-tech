import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Phone } from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { CERTIFICATIONS, COMPANY } from '../data/siteData'

export default function Certifications() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold text-brand-green-light uppercase tracking-wider mb-3">
            Trust & Credibility
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Dealer Certificates & Accreditations
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">
            Our certifications and awards reflect our commitment to quality,
            reliability, and customer satisfaction in the power solutions industry.
          </p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATIONS.map((cert, i) => (
              <FadeInSection key={cert.title} delay={i * 80}>
                <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-brand-green/20 hover:shadow-md transition-all h-full flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-gray-50 relative">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-brand-navy">
                      {cert.year}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-semibold text-brand-navy mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed flex-1">
                      {cert.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2 text-xs font-medium text-brand-green">
                      <BadgeCheck size={16} />
                      Verified Certificate
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Dealer Network */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <div>
                <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                  Dealer Program
                </p>
                <h2 className="text-3xl font-display font-bold text-brand-navy mb-6">
                  Join Our Trusted Dealer Network
                </h2>
                <p className="text-brand-muted leading-relaxed mb-6">
                  Become an authorized dealer and gain access to our complete product
                  range, competitive dealer margins, marketing support, and dedicated
                  technical assistance. Our dealer program is designed to help you
                  grow your business while offering your customers the best power
                  solutions available.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    'Competitive dealer margins and pricing',
                    'Marketing and branding support',
                    'Technical training and certification',
                    'Priority access to new product launches',
                    'Dedicated relationship manager',
                    'Co-branded marketing materials',
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2.5">
                      <BadgeCheck size={16} className="text-brand-green shrink-0" />
                      <span className="text-sm text-brand-slate">{point}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
                >
                  Become a Dealer
                  <ArrowRight size={16} />
                </Link>
              </div>
            </FadeInSection>

            <FadeInSection delay={150}>
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=700&q=80"
                alt="Business partnership"
                className="rounded-2xl w-full aspect-[4/3] object-cover"
              />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Partner With a Certified Manufacturer
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Our certifications are a testament to our manufacturing excellence.
            Partner with us for products you can confidently recommend to your
            customers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-white/15 transition-colors"
            >
              <Phone size={16} />
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
