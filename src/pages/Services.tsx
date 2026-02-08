import { Link } from 'react-router-dom'
import {
  Wrench,
  CalendarCheck,
  Headphones,
  ShieldCheck,
  ClipboardList,
  GraduationCap,
  ArrowRight,
  Phone,
  CheckCircle,
} from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { SERVICES, COMPANY } from '../data/siteData'

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  wrench: Wrench,
  calendar: CalendarCheck,
  headphones: Headphones,
  shield: ShieldCheck,
  clipboard: ClipboardList,
  users: GraduationCap,
}

export default function Services() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold text-brand-green-light uppercase tracking-wider mb-3">
            Our Services
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Comprehensive Support & Services
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">
            From installation to maintenance, we provide end-to-end services to
            ensure your power systems operate at peak performance.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => {
              const Icon = ICON_MAP[service.icon] || Wrench
              return (
                <FadeInSection key={service.title} delay={i * 80}>
                  <div className="bg-white rounded-xl p-8 border border-gray-100 hover:border-brand-green/20 hover:shadow-md transition-all h-full flex flex-col">
                    <div className="w-14 h-14 bg-brand-green/10 rounded-xl flex items-center justify-center mb-6">
                      <Icon size={26} className="text-brand-green" />
                    </div>
                    <h3 className="text-xl font-semibold text-brand-navy mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed flex-1">
                      {service.description}
                    </p>
                    <div className="mt-6 pt-6 border-t border-gray-50">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:text-brand-green-dark transition-colors"
                      >
                        Learn more
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </FadeInSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInSection>
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                How It Works
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-4">
                Our Service Process
              </h2>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Enquiry',
                desc: 'Share your requirements and our team will assess your power needs.',
              },
              {
                step: '02',
                title: 'Site Survey',
                desc: 'Our engineers conduct a thorough on-site assessment at no cost.',
              },
              {
                step: '03',
                title: 'Custom Solution',
                desc: 'We design a tailored solution with detailed specifications and pricing.',
              },
              {
                step: '04',
                title: 'Installation & Support',
                desc: 'Professional installation followed by comprehensive after-sales support.',
              },
            ].map((item, i) => (
              <FadeInSection key={item.step} delay={i * 100}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <span className="text-xl font-bold text-brand-green">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <div>
                <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                  Why Choose Us
                </p>
                <h2 className="text-3xl font-display font-bold text-brand-navy mb-6">
                  Dedicated Service at Every Step
                </h2>
                <div className="space-y-5">
                  {[
                    { title: 'Certified Technicians', desc: 'Our installation and service teams are factory-trained and certified.' },
                    { title: 'Quick Response Times', desc: 'Average response time under 24 hours for service requests.' },
                    { title: 'Genuine Parts', desc: 'All replacements use genuine manufacturer parts with warranty.' },
                    { title: 'Pan-India Coverage', desc: 'Service available through our network of 500+ authorized partners.' },
                    { title: 'Transparent Pricing', desc: 'No hidden charges. All costs communicated upfront before any work begins.' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-brand-green mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-brand-navy">
                          {item.title}
                        </p>
                        <p className="text-sm text-brand-muted">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={150}>
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=700&q=80"
                alt="Service team at work"
                className="rounded-2xl w-full aspect-[4/3] object-cover"
              />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-green">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Need Service or Support?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Our team is available {COMPANY.hours.toLowerCase()} to assist you with any
            queries, service requests, or technical support needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-brand-green px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              Contact Our Team
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center gap-2 bg-white/20 text-white border border-white/30 px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-white/30 transition-colors"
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
