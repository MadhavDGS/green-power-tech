import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Phone, CheckCircle } from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { PRODUCT_CATEGORIES, COMPANY } from '../data/siteData'

export default function ProductCategory() {
  const { categorySlug } = useParams<{ categorySlug: string }>()
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === categorySlug)

  if (!category) {
    return <Navigate to="/products" replace />
  }

  // Find adjacent categories for navigation
  const currentIndex = PRODUCT_CATEGORIES.findIndex((c) => c.slug === categorySlug)
  const prevCategory = currentIndex > 0 ? PRODUCT_CATEGORIES[currentIndex - 1] : null
  const nextCategory =
    currentIndex < PRODUCT_CATEGORIES.length - 1
      ? PRODUCT_CATEGORIES[currentIndex + 1]
      : null

  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            All Products
          </Link>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            {category.title}
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">{category.subtitle}</p>
        </div>
      </section>

      {/* Category Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <FadeInSection>
              <img
                src={category.image}
                alt={category.title}
                className="rounded-2xl w-full aspect-[4/3] object-cover"
              />
            </FadeInSection>
            <FadeInSection delay={150}>
              <div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-4">
                  About Our {category.title}
                </h2>
                <p className="text-brand-muted leading-relaxed mb-6">
                  {category.description}
                </p>
                <div className="space-y-2 mb-6">
                  {[
                    'Genuine Microtek products with full warranty',
                    'Free installation and product training',
                    'Technical support and after-sales service',
                    'Delivery across 500+ locations in India',
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-brand-green shrink-0" />
                      <span className="text-sm text-brand-slate">{point}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
                >
                  Get Best Price
                  <ArrowRight size={16} />
                </Link>
              </div>
            </FadeInSection>
          </div>

          {/* Product Items Grid */}
          <FadeInSection>
            <div className="text-center mb-12">
              <h2 className="text-2xl font-display font-bold text-brand-navy">
                Available Models
              </h2>
            </div>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.items.map((item, i) => (
              <FadeInSection key={item.name} delay={i * 80}>
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:border-brand-green/30 hover:shadow-lg transition-all duration-300 group">
                  <div className="aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-brand-navy mb-2">
                      {item.name}
                    </h3>
                    <span className="inline-block text-xs font-medium bg-brand-green/10 text-brand-green px-3 py-1 rounded-full mb-4">
                      {item.feature}
                    </span>
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-brand-navy text-white py-2.5 rounded-lg text-sm font-medium hover:bg-brand-blue transition-colors"
                      >
                        <Phone size={14} />
                        Enquire Now
                      </a>
                    ) : (
                      <Link
                        to="/contact"
                        className="flex items-center justify-center gap-2 w-full bg-brand-navy text-white py-2.5 rounded-lg text-sm font-medium hover:bg-brand-blue transition-colors"
                      >
                        <Phone size={14} />
                        Enquire Now
                      </Link>
                    )}
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-8 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {prevCategory ? (
            <Link
              to={`/products/${prevCategory.slug}`}
              className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-green transition-colors"
            >
              <ArrowLeft size={16} />
              {prevCategory.title}
            </Link>
          ) : (
            <div />
          )}
          {nextCategory ? (
            <Link
              to={`/products/${nextCategory.slug}`}
              className="flex items-center gap-2 text-sm font-medium text-brand-muted hover:text-brand-green transition-colors"
            >
              {nextCategory.title}
              <ArrowRight size={16} />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Interested in Our {category.title}?
          </h2>
          <p className="text-white/60 mb-6 max-w-xl mx-auto">
            Reach out for detailed specifications, bulk pricing, and dealer
            opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
            >
              Request a Quote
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
