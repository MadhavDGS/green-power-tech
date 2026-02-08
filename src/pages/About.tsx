import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { COMPANY, STATS } from '../data/siteData'

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            About Us
          </h1>
          <p className="text-white/60 max-w-xl">
            Authorized channel partner providing reliable power backup and solar
            solutions since {COMPANY.established}.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <FadeInSection>
              <img
                src="https://satyajan.com/images/hero/homepagesolar.jpeg"
                alt="Satyajan Energy Solutions"
                className="rounded-xl w-full aspect-[4/3] object-cover"
              />
            </FadeInSection>
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-5">
                Who We Are
              </h2>
              <div className="space-y-4 text-brand-muted leading-relaxed text-[15px]">
                <p>
                  Satyajan Energy Solutions is an authorized channel partner
                  providing reliable power backup and solar solutions. We offer a
                  wide range of inverters, batteries, UPS systems, and solar
                  solutions to ensure uninterrupted power for homes and businesses.
                </p>
                <p>
                  With years of experience and a commitment to quality, we deliver
                  energy-efficient and future-ready solutions. Our team provides
                  fast delivery, expert installation, and strong after-sales
                  support.
                </p>
                <p>
                  Trusted by dealers and customers across the region, we combine
                  competitive pricing with excellent service. At Satyajan Energy
                  Solutions, your needs are our top priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <FadeInSection>
              <div className="bg-white rounded-lg p-6 border border-gray-100 h-full">
                <h3 className="font-semibold text-brand-navy mb-2">Our Mission</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  To provide reliable, sustainable energy solutions that empower
                  homes and businesses across India.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection delay={80}>
              <div className="bg-white rounded-lg p-6 border border-gray-100 h-full">
                <h3 className="font-semibold text-brand-navy mb-2">Our Vision</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  To be India's most trusted partner for clean energy and power
                  backup solutions.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection delay={160}>
              <div className="bg-white rounded-lg p-6 border border-gray-100 h-full">
                <h3 className="font-semibold text-brand-navy mb-2">Our Values</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Quality, reliability, customer satisfaction, and commitment to
                  a sustainable future.
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-brand-green">
                  {stat.value}
                </p>
                <p className="text-sm text-brand-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-xl font-display font-bold text-brand-navy mb-6 text-center">
            Company Information
          </h2>
          <div className="bg-white rounded-lg border border-gray-100 divide-y divide-gray-50">
            {[
              { label: 'Registered Name', value: COMPANY.legalName },
              { label: 'Nature of Business', value: COMPANY.natureOfBusiness },
              { label: 'Year Established', value: String(COMPANY.established) },
              { label: 'Location', value: 'Hyderabad, Telangana' },
              { label: 'Email', value: COMPANY.email },
              { label: 'Phone', value: COMPANY.phone },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-5 py-3"
              >
                <span className="text-sm text-brand-muted">{row.label}</span>
                <span className="text-sm font-medium text-brand-navy">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-brand-navy">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-display font-bold text-white mb-3">
            Ready to switch to clean energy?
          </h2>
          <p className="text-white/60 mb-6">
            Get in touch for a free consultation and customized solution.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-brand-green-dark transition-colors"
          >
            Contact Us
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </>
  )
}
