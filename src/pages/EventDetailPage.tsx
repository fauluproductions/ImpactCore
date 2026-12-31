import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { isSafeUrl } from '../lib/firebase';
import { PageBanner } from '../components/PageBanner';
import { PageMeta } from '../components/PageMeta';

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { events } = useSite();

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 space-y-4">
        <PageMeta title="Event not found" />
        <h1 className="font-display text-3xl font-medium text-[#102B46]">Event not found</h1>
        <p className="text-sm text-slate-600">This event may have concluded or been removed.</p>
        <Link to="/events" className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
          <ArrowLeft className="w-4 h-4" />
          Back to all events
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageMeta title={event.title} description={event.description} />
      <PageBanner
        kicker={`Event · ${event.category}`}
        title={event.title}
        description={event.dateLabel}
        breadcrumbs={[{ label: 'Events', to: '/events' }, { label: event.title }]}
      />

      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-6">
          <h2 className="font-display text-2xl font-medium text-[#102B46]">About this event</h2>
          <p className="text-base text-slate-700 leading-relaxed max-w-2xl">{event.description}</p>
          <p className="text-xs text-slate-500 pt-2">
            Update event schedules, speakers, and RSVP links directly from the Events section in the Administration Portal.
          </p>
          <Link to="/events" className="inline-flex items-center gap-2 text-sm font-medium text-[#102B46] hover:text-[#16856B]">
            <ArrowLeft className="w-4 h-4" />
            All upcoming events
          </Link>
        </div>

        <aside className="lg:col-span-4 bg-[#F5F7FA] border border-slate-200 p-6 space-y-5 h-fit">
          <h2 className="font-display text-xl font-medium text-[#102B46]">Event logistics</h2>
          <dl className="space-y-4 text-sm">
            <div className="pb-3 border-b border-slate-200 flex gap-2.5">
              <Calendar className="w-4 h-4 text-[#16856B] shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-slate-500">Schedule</dt>
                <dd className="font-medium text-[#102B46]">{event.dateLabel}</dd>
              </div>
            </div>
            <div className="flex gap-2.5">
              <MapPin className="w-4 h-4 text-[#16856B] shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-slate-500">Venue</dt>
                <dd className="font-medium text-[#102B46]">{event.location}</dd>
              </div>
            </div>
          </dl>
          {isSafeUrl(event.registrationUrl) ? (
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-2.5 text-center text-sm font-medium text-white bg-[#16856B]"
            >
              Register externally
            </a>
          ) : (
            <Link
              to="/contact"
              className="block w-full py-2.5 text-center text-sm font-medium text-white bg-[#102B46]"
            >
              Enquire to attend
            </Link>
          )}
        </aside>
      </section>
    </div>
  );
}
