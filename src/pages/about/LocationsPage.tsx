import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PageBanner } from '../../components/PageBanner';
import { PageMeta } from '../../components/PageMeta';

const DEMO_LOCATIONS = [
  {
    region: 'Central Hub (Demo)',
    type: 'Secretariat & Digital Lab',
    focus: 'Coordination, digital skills workshops, governance meetings, and volunteer onboarding.',
  },
  {
    region: 'Peri-Urban Learning Centres (Demo)',
    type: 'Partner Schools & Pavilions',
    focus: 'Youth development circles, mentorship sessions, and after-school literacy access.',
  },
  {
    region: 'Cooperative Market Districts (Demo)',
    type: 'Enterprise Outreach Sites',
    focus: 'Bookkeeping clinics, artisan collective reviews, and livelihoods training.',
  },
  {
    region: 'Watershed & Rural Sites (Demo)',
    type: 'Community Outreach Zones',
    focus: 'Preventive health dialogues, emergency preparedness, and agroforestry stewardship.',
  },
];

export function LocationsPage() {
  const { settings } = useSite();

  return (
    <div className="bg-white">
      <PageMeta
        title="Where We Work"
        description={`Operating hubs and demonstration locations for ${settings.orgName}.`}
      />
      <PageBanner
        kicker="About Us · Where We Work"
        title="Local presence across sample operating regions"
        description="Replace these demonstration hubs with verified counties, districts, or partner facilities before launch."
        breadcrumbs={[{ label: 'About Us', to: '/about' }, { label: 'Where We Work' }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DEMO_LOCATIONS.map((loc) => (
            <div key={loc.region} className="border border-slate-200 p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#16856B]">
                <MapPin className="w-4 h-4" />
                <span>{loc.type}</span>
              </div>
              <h2 className="font-display text-2xl font-medium text-[#102B46]">{loc.region}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{loc.focus}</p>
            </div>
          ))}
        </div>

        <div className="border border-slate-200 bg-[#F5F7FA] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-medium text-[#102B46]">Registered office (Demo)</h3>
            <p className="text-sm text-slate-600">{settings.physicalAddress}</p>
            <p className="text-xs text-slate-500">{settings.officeHours}</p>
          </div>
          <Link to="/contact" className="px-5 py-2.5 text-sm font-medium text-white bg-[#102B46] whitespace-nowrap">
            Contact our office
          </Link>
        </div>
      </section>
    </div>
  );
}
