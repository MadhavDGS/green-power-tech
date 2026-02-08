import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { COMPANY, PRODUCT_CATEGORIES } from '../data/siteData'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.phone || !formData.message) {
      setStatus('error')
      return
    }

    setStatus('sending')

    // Simulate form submission
    setTimeout(() => {
      setStatus('sent')
      setFormData({ name: '', email: '', phone: '', product: '', message: '' })
    }, 1500)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (status === 'error') setStatus('idle')
  }

  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold text-brand-green-light uppercase tracking-wider mb-3">
            Get In Touch
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Request a Quote Today
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">
            Share your requirements and our team will get back to you with the best
            pricing and solutions.
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <FadeInSection>
                <div className="bg-white rounded-xl p-8 md:p-10 border border-gray-100 shadow-sm">
                  {status === 'sent' ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-5">
                        <CheckCircle size={32} className="text-brand-green" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-brand-navy mb-3">
                        Thank You
                      </h3>
                      <p className="text-brand-muted max-w-md mx-auto mb-6">
                        Your enquiry has been submitted successfully. Our team will
                        review your requirements and get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="text-sm font-medium text-brand-green hover:text-brand-green-dark transition-colors"
                      >
                        Submit another enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <h2 className="text-xl font-semibold text-brand-navy mb-6">
                        Send Us Your Requirements
                      </h2>

                      {status === 'error' && (
                        <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-4 py-3 mb-6 text-sm text-red-700">
                          <AlertCircle size={16} />
                          Please fill in all required fields.
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block text-sm font-medium text-brand-slate mb-1.5">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition-colors"
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-brand-slate mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition-colors"
                            placeholder="Enter your email"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5 mb-5">
                        <div>
                          <label className="block text-sm font-medium text-brand-slate mb-1.5">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition-colors"
                            placeholder="Enter your phone number"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-brand-slate mb-1.5">
                            Product Interest
                          </label>
                          <select
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition-colors bg-white"
                          >
                            <option value="">Select a product</option>
                            {PRODUCT_CATEGORIES.map((cat) => (
                              <option key={cat.slug} value={cat.title}>
                                {cat.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium text-brand-slate mb-1.5">
                          Your Requirements <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition-colors resize-none"
                          placeholder="Describe your requirements, quantity needed, or any specific specifications..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {status === 'sending' ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Get Best Price
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </FadeInSection>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <FadeInSection delay={150}>
                <div className="space-y-6">
                  {/* Contact Card */}
                  <div className="bg-white rounded-xl p-7 border border-gray-100">
                    <h3 className="text-lg font-semibold text-brand-navy mb-6">
                      Contact Information
                    </h3>
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                          <MapPin size={18} className="text-brand-green" />
                        </div>
                        <div>
                          <p className="text-xs text-brand-muted mb-0.5">
                            Our Address
                          </p>
                          <p className="text-sm font-medium text-brand-navy">
                            {COMPANY.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                          <Phone size={18} className="text-brand-green" />
                        </div>
                        <div>
                          <p className="text-xs text-brand-muted mb-0.5">
                            Phone Number
                          </p>
                          <a
                            href={`tel:${COMPANY.phone}`}
                            className="text-sm font-medium text-brand-navy hover:text-brand-green transition-colors"
                          >
                            {COMPANY.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                          <Mail size={18} className="text-brand-green" />
                        </div>
                        <div>
                          <p className="text-xs text-brand-muted mb-0.5">
                            Email Address
                          </p>
                          <a
                            href={`mailto:${COMPANY.email}`}
                            className="text-sm font-medium text-brand-navy hover:text-brand-green transition-colors"
                          >
                            {COMPANY.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center shrink-0">
                          <Clock size={18} className="text-brand-green" />
                        </div>
                        <div>
                          <p className="text-xs text-brand-muted mb-0.5">
                            Business Hours
                          </p>
                          <p className="text-sm font-medium text-brand-navy">
                            {COMPANY.hours}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Response rate */}
                  <div className="bg-brand-green rounded-xl p-7 text-white">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm font-medium text-white/80">Response Rate</p>
                      <p className="text-3xl font-bold">{COMPANY.responseRate}%</p>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                      <div
                        className="bg-white rounded-full h-2"
                        style={{ width: `${COMPANY.responseRate}%` }}
                      />
                    </div>
                    <p className="text-sm text-white/80">
                      Our team typically responds to enquiries within a few hours
                      during business days.
                    </p>
                  </div>

                  {/* Quick Contact */}
                  <div className="bg-brand-navy rounded-xl p-7 text-center">
                    <p className="text-white/80 text-sm mb-4">
                      Need immediate assistance?
                    </p>
                    <a
                      href={`tel:${COMPANY.phone}`}
                      className="inline-flex items-center gap-2 bg-white text-brand-navy px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors w-full justify-center"
                    >
                      <Phone size={16} />
                      Call Us Now
                    </a>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-gray-100">
        <div className="w-full h-64 md:h-80 flex items-center justify-center bg-gray-200 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-navy/5" />
          <div className="text-center z-10">
            <MapPin size={32} className="text-brand-green mx-auto mb-3" />
            <p className="text-sm font-medium text-brand-navy">{COMPANY.address}</p>
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(COMPANY.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-green hover:text-brand-green-dark transition-colors mt-2 inline-block"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
