import { Link } from 'react-router-dom'
import { ChevronRight, ArrowRight } from 'lucide-react'
import FadeInSection from '../components/FadeInSection'
import { PRODUCT_CATEGORIES } from '../data/siteData'

export default function Products() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-brand-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm font-semibold text-brand-green-light uppercase tracking-wider mb-3">
            Product Catalogue
          </p>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Premium Power Equipment & Energy Solutions
          </h1>
          <p className="text-white/70 max-w-2xl text-lg">
            Explore our comprehensive range of high-quality inverters, batteries,
            UPS systems, and solar products designed for reliability and performance.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 md:py-28 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {PRODUCT_CATEGORIES.map((cat, catIndex) => (
              <FadeInSection key={cat.slug}>
                <div
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    catIndex % 2 === 1 ? 'lg:direction-rtl' : ''
                  }`}
                >
                  {/* Image side */}
                  <div className={catIndex % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="relative group">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="rounded-2xl w-full aspect-[4/3] object-cover"
                      />
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-brand-navy/30 to-transparent" />
                      <div className="absolute bottom-5 left-5">
                        <span className="bg-white/95 backdrop-blur-sm text-brand-navy text-sm font-semibold px-4 py-2 rounded-lg">
                          {cat.items.length} Products
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className={catIndex % 2 === 1 ? 'lg:order-1' : ''}>
                    <h2 className="text-2xl md:text-3xl font-display font-bold text-brand-navy mb-3">
                      {cat.title}
                    </h2>
                    <p className="text-brand-muted leading-relaxed mb-6">
                      {cat.description}
                    </p>

                    {/* Product list */}
                    <div className="space-y-3 mb-8">
                      {cat.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between bg-white rounded-lg px-5 py-3.5 border border-gray-100"
                        >
                          <div>
                            <p className="text-sm font-medium text-brand-navy">
                              {item.name}
                            </p>
                          </div>
                          <span className="text-xs font-medium bg-brand-green/10 text-brand-green px-3 py-1 rounded-full">
                            {item.feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      to={`/products/${cat.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green hover:text-brand-green-dark transition-colors"
                    >
                      View full range
                      <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
            Need Custom Specifications?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Contact our team for customized power solutions tailored to your specific
            requirements. We offer competitive pricing for bulk orders.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-7 py-3.5 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
          >
            Get Best Price
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
