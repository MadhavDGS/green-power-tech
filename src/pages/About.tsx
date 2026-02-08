import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  Users,
  Calendar,
  TrendingUp,
  CheckCircle,
  Award,
  Target,
} from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { COMPANY, STATS } from '../data/siteData'

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold text-brand-green-light uppercase tracking-wider mb-3">
            About Us
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            India's Trusted Manufacturer of Premium Power Solutions
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">
            With over 15 years of industry experience, we deliver cutting-edge
            power equipment and energy solutions that power millions of homes and
            businesses.
          </p>
        </div>
      </section>

      {/* Company Story */}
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
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-2xl font-bold text-brand-navy">
                        {COMPANY.established}
                      </p>
                      <p className="text-xs text-brand-muted">Established</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-brand-navy">500+</p>
                      <p className="text-xs text-brand-muted">Dealers Pan-India</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={150}>
              <div>
                <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                  Our Story
                </p>
                <h2 className="text-3xl font-display font-bold text-brand-navy mb-6">
                  A Legacy of Quality and Innovation
                </h2>
                <div className="space-y-4 text-brand-muted leading-relaxed">
                  <p>
                    Founded in {COMPANY.established}, {COMPANY.name} began with a clear
                    mission: to manufacture reliable, efficient, and affordable power
                    solutions for every Indian home and business. Over the years, we
                    have grown from a small manufacturing unit to one of North India's
                    most trusted power equipment brands.
                  </p>
                  <p>
                    Our commitment to quality is reflected in every product we
                    manufacture. From raw material sourcing to final assembly, every
                    step undergoes rigorous quality checks to ensure our products meet
                    the highest international standards.
                  </p>
                  <p>
                    Today, with a network of over 500 authorized dealers across India,
                    we continue to expand our reach while maintaining the quality and
                    service that our customers have come to expect.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-cream py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat, i) => (
              <FadeInSection key={i} delay={i * 80}>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-brand-green mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-brand-muted">{stat.label}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInSection>
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-brand-green uppercase tracking-wider mb-3">
                What Drives Us
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-navy mb-4">
                Our Core Values
              </h2>
            </div>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Quality First',
                desc: 'Every product undergoes stringent quality testing. We hold ISO 9001:2015 and BIS certifications to ensure consistent manufacturing standards.',
              },
              {
                icon: Target,
                title: 'Innovation',
                desc: 'Continuous investment in research and development to deliver products that leverage the latest technology in power management and solar energy.',
              },
              {
                icon: Users,
                title: 'Customer Focus',
                desc: 'Our dealer network and support infrastructure are designed to ensure every customer receives timely service and technical assistance.',
              },
              {
                icon: TrendingUp,
                title: 'Sustainability',
                desc: 'Committed to a greener future through our expanding solar product range and energy-efficient manufacturing processes.',
              },
              {
                icon: CheckCircle,
                title: 'Reliability',
                desc: 'Products engineered for long service life and consistent performance, backed by comprehensive warranty coverage.',
              },
              {
                icon: Building2,
                title: 'Trust',
                desc: 'Over 15 years of delivering on our promises has built lasting relationships with dealers and customers across the country.',
              },
            ].map((value, i) => (
              <FadeInSection key={value.title} delay={i * 80}>
                <div className="bg-gray-50 rounded-xl p-7 border border-gray-100">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center mb-5">
                    <value.icon size={22} className="text-brand-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-brand-navy mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <FadeInSection>
            <div className="text-center mb-12">
              <h2 className="text-2xl font-display font-bold text-brand-navy">
                Company Details
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection>
            <div className="max-w-2xl mx-auto bg-white rounded-xl border border-gray-100 overflow-hidden">
              {[
                { label: 'Nature of Business', value: COMPANY.natureOfBusiness, icon: Building2 },
                { label: 'Employees', value: COMPANY.employees, icon: Users },
                { label: 'Legal Status', value: COMPANY.legalStatus, icon: CheckCircle },
                { label: 'Annual Turnover', value: COMPANY.turnover, icon: TrendingUp },
                { label: 'Year Established', value: String(COMPANY.established), icon: Calendar },
                { label: 'GST Number', value: COMPANY.gst, icon: Award },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 px-6 py-4 ${
                    i < 5 ? 'border-b border-gray-50' : ''
                  }`}
                >
                  <item.icon size={18} className="text-brand-green shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-brand-muted">{item.label}</p>
                    <p className="text-sm font-medium text-brand-navy">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-green">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Ready to Partner With Us?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Whether you are a dealer looking to expand your product line or a
            business seeking reliable power solutions, we are here to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-brand-green px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Contact Us Today
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
