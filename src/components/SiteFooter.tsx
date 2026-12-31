import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { isSafeUrl } from '../lib/firebase';

export function SiteFooter() {
  const { settings } = useSite();

  const socials = [
    { label: 'LinkedIn', url: settings.socialLinkedIn },
    { label: 'Facebook', url: settings.socialFacebook },
    { label: 'X', url: settings.socialX },
    { label: 'Instagram', url: settings.socialInstagram },
    { label: 'YouTube', url: settings.socialYouTube },
  ].filter((s) => isSafeUrl(s.url));

  return (
    <footer className="text-white" style={{ backgroundColor: 'var(--brand-primary)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-2xl font-medium text-white">{settings.orgName}</h2>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">{settings.footerSummary}</p>
            <p className="text-xs text-white/65 font-mono-tabular leading-relaxed">
              {settings.registrationLabel}
            </p>
            {socials.length > 0 && (
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 underline underline-offset-4 hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/70">About</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about/our-story" className="text-white/85 hover:text-white">Our Story</Link></li>
              <li><Link to="/about/mission-vision" className="text-white/85 hover:text-white">Vision & Mission</Link></li>
              <li><Link to="/about/leadership" className="text-white/85 hover:text-white">Leadership</Link></li>
              <li><Link to="/about/governance" className="text-white/85 hover:text-white">Governance</Link></li>
              <li><Link to="/about/locations" className="text-white/85 hover:text-white">Where We Work</Link></li>
              <li><Link to="/contact" className="text-white/85 hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/70">Programmes</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/programmes/education" className="text-white/85 hover:text-white">Education</Link></li>
              <li><Link to="/programmes/livelihoods" className="text-white/85 hover:text-white">Livelihoods</Link></li>
              <li><Link to="/programmes/women-empowerment" className="text-white/85 hover:text-white">Women Empowerment</Link></li>
              <li><Link to="/programmes/youth-development" className="text-white/85 hover:text-white">Youth Development</Link></li>
              <li><Link to="/programmes/health" className="text-white/85 hover:text-white">Health</Link></li>
              <li><Link to="/programmes/humanitarian-assistance" className="text-white/85 hover:text-white">Humanitarian</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/70">Get Involved</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/donate" className="text-white/85 hover:text-white">Donate</Link></li>
              <li><Link to="/volunteer" className="text-white/85 hover:text-white">Volunteer</Link></li>
              <li><Link to="/partners" className="text-white/85 hover:text-white">Become a Partner</Link></li>
              <li><Link to="/sponsor" className="text-white/85 hover:text-white">Sponsor a Programme</Link></li>
              <li><Link to="/careers" className="text-white/85 hover:text-white">Careers</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/70">Accountability</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/resources/annual-reports" className="text-white/85 hover:text-white">Annual Reports</Link></li>
              <li><Link to="/resources/publications" className="text-white/85 hover:text-white">Publications</Link></li>
              <li><Link to="/policies" className="text-white/85 hover:text-white">Policies</Link></li>
              <li><Link to="/privacy-policy" className="text-white/85 hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/safeguarding" className="text-white/85 hover:text-white">Safeguarding</Link></li>
              <li><Link to="/report-concern" className="text-white/85 hover:text-white">Report a Concern</Link></li>
              <li><Link to="/login" className="text-white/85 hover:text-white">Staff Login</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} {settings.orgName}. Demonstration content only.</p>
          <p>ImpactCore Nonprofit Template developed by Olivier De Pro Digital Marketing Agency.</p>
        </div>
      </div>
    </footer>
  );
}
