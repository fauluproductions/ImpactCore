import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';

const LEGACY_SLUG_MAP: Record<string, string> = {
  'education-and-digital-skills': 'education',
  'livelihoods-and-entrepreneurship': 'livelihoods',
  'women-and-youth-empowerment': 'women-empowerment',
  'health-and-wellbeing': 'health',
};

export function ProgrammeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { programmes } = useSite();

  const normalizedSlug = slug ? LEGACY_SLUG_MAP[slug] || slug : '';
  const programme = programmes.find(
    (p) => p.slug === normalizedSlug || p.slug === slug,
  );

  if (!programme) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 space-y-4">
        <PageMeta title="Programme not found" />
        <h1 className="font-display text-3xl font-medium text-[#102B46]">Programme not found</h1>
        <p className="text-sm text-slate-600">
          This programme page may have been renamed or moved to draft inside the administration portal.
        </p>
        <Link to="/programmes" className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
          <ArrowLeft className="w-4 h-4" />
          Back to all programmes
        </Link>
      </div>
    );
  }

  const objectiveLines = programme.objectives
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const otherProgrammes = programmes.filter((p) => p.id !== programme.id).slice(0, 3);

  return (
    <div className="bg-white">
      <PageMeta title={programme.title} description={programme.summary} />

      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-6">
          <Breadcrumbs
            items={[{ label: 'Programmes', to: '/programmes' }, { label: programme.title }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#16856B]">
                {programme.category}{programme.isDemo ? ' · Demonstration content' : ''}
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl font-medium leading-tight"
                style={{ color: 'var(--brand-primary)' }}
              >
                {programme.title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{programme.summary}</p>
            </div>
            <div className="lg:col-span-6 aspect-[4/3] bg-slate-100 overflow-hidden">
              <SafeImage
                src={programme.imageUrl}
                alt={programme.title}
                fallbackTitle={programme.title}
                fallbackCategory={programme.category}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#102B46]">Programme overview</h2>
            <div className="space-y-4 text-base text-slate-700 leading-relaxed max-w-2xl">
              {programme.description.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {objectiveLines.length > 0 && (
              <div className="pt-8 border-t border-slate-200 space-y-4 max-w-2xl">
                <h2 className="font-display text-2xl font-medium text-[#102B46]">Key objectives</h2>
                <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                  {objectiveLines.map((obj, idx) => (
                    <li key={idx} className="flex gap-4 pb-3 border-b border-slate-100">
                      <span className="font-mono-tabular text-xs text-[#16856B] pt-1">
                        0{idx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F5F7FA] border border-slate-200 p-6 space-y-5">
              <h2 className="font-display text-xl font-medium text-[#102B46]">Programme details</h2>
              <dl className="space-y-4 text-sm">
                <div className="pb-3 border-b border-slate-200">
                  <dt className="text-xs text-slate-500">Category</dt>
                  <dd className="font-medium text-[#102B46] mt-0.5">{programme.category}</dd>
                </div>
                <div className="pb-3 border-b border-slate-200">
                  <dt className="text-xs text-slate-500">Operating area</dt>
                  <dd className="font-medium text-[#102B46] mt-0.5">{programme.location || 'To be confirmed'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Beneficiary reporting</dt>
                  <dd className="text-slate-700 mt-0.5">
                    {programme.beneficiariesLabel || 'Enter verified counts in Admin'}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to="/sponsor"
                  className="w-full py-2.5 text-center text-sm font-medium text-white"
                  style={{ backgroundColor: 'var(--brand-primary)' }}
                >
                  Sponsor this programme
                </Link>
                <Link
                  to="/volunteer"
                  className="w-full py-2.5 text-center text-sm font-medium border border-slate-300 text-[#102B46] bg-white hover:bg-slate-50"
                >
                  Apply to volunteer
                </Link>
                <Link
                  to="/donate"
                  className="w-full py-2.5 text-center text-sm font-medium text-[#16856B] hover:underline"
                >
                  Make a pledge enquiry
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {otherProgrammes.length > 0 && (
        <section className="bg-[#F5F7FA] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-14 space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#102B46]">Explore other programmes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProgrammes.map((item) => (
                <Link
                  key={item.id}
                  to={`/programmes/${item.slug}`}
                  className="bg-white border border-slate-200 p-6 space-y-2 hover:border-[#16856B] transition-colors"
                >
                  <p className="text-xs text-slate-500">{item.category}</p>
                  <h3 className="font-display text-xl font-medium text-[#102B46]">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
