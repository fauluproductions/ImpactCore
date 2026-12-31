import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { HERO_IMAGE } from '../data/demoData';
import { PageBanner } from '../components/PageBanner';
import { PageMeta } from '../components/PageMeta';

const ABOUT_SECTIONS = [
  {
    to: '/about/our-story',
    title: 'Our Story',
    description: 'How the initiative began, community listening sessions, and key template milestones.',
  },
  {
    to: '/about/mission-vision',
    title: 'Vision & Mission',
    description: 'Our guiding purpose, core values, and long-term community objectives.',
  },
  {
    to: '/about/leadership',
    title: 'Leadership',
    description: 'Executive and programme leads coordinating day-to-day community work.',
  },
  {
    to: '/about/governance',
    title: 'Governance',
    description: 'Board oversight, fiduciary stewardship, and ethical accountability commitments.',
  },
  {
    to: '/about/locations',
    title: 'Where We Work',
    description: 'Regional hubs, outreach sites, and how new chapters can be added.',
  },
];

export function AboutPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="About Us"
        description={`Explore the story, vision, leadership, governance, and locations of ${settings.orgName}.`}
      />
      <PageBanner
        variant="split"
        kicker="About us · Demonstration profile"
        title="Accountable community action grounded in local leadership"
        description={`${settings.orgName} showcases how nonprofits can organize history, governance, and operating locations into clear, dedicated pages.`}
        breadcrumbs={[{ label: 'About Us' }]}
        imageUrl={HERO_IMAGE}
        imageAlt="Community hub gathering"
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ABOUT_SECTIONS.map((sec) => (
            <Link
              key={sec.to}
              to={sec.to}
              className="group border border-slate-200 p-7 flex flex-col justify-between space-y-6 hover:border-[#16856B] transition-colors bg-white"
            >
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-medium text-[#102B46]">{sec.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{sec.description}</p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
                Explore page
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}

          <div className="border border-slate-200 p-7 bg-[#F5F7FA] flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#16856B]">Registration placeholder</p>
              <h2 className="font-display text-2xl font-medium text-[#102B46]">Legal standing</h2>
              <p className="text-xs font-mono-tabular text-slate-600 leading-relaxed">
                {settings.registrationLabel}
              </p>
            </div>
            <Link to="/policies" className="text-sm font-medium text-[#102B46] hover:text-[#16856B] underline underline-offset-4">
              Review public policies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
