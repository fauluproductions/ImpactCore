import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <div className="bg-white">
      <PageMeta title="Page Not Found" description="The requested page could not be found." />
      <section className="max-w-3xl mx-auto px-6 py-24 lg:py-32 space-y-6">
        <p className="font-mono-tabular text-sm text-[#16856B]">Error 404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#102B46]">
          Page not found
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-xl">
          The page you requested may have moved, been renamed, or does not exist. Use the links
          below to continue browsing.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/"
            className="px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            Return home
          </Link>
          <Link
            to="/programmes"
            className="px-6 py-3 text-sm font-medium border border-slate-300 text-[#102B46] hover:bg-slate-50"
          >
            Explore programmes
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 text-sm font-medium text-[#16856B] hover:underline"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
