import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-brand-cream px-6">
      <div className="text-center max-w-lg">
        <p className="text-8xl font-display font-bold text-brand-navy/10 mb-4">
          404
        </p>
        <h1 className="text-3xl font-display font-bold text-brand-navy mb-4">
          Page Not Found
        </h1>
        <p className="text-brand-muted leading-relaxed mb-8">
          The page you are looking for does not exist or may have been moved.
          Please check the URL or navigate back to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-brand-green-dark transition-colors"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 bg-white text-brand-navy border border-gray-200 px-6 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  )
}
