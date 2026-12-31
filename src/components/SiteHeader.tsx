import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface DropdownGroup {
  label: string;
  to: string;
  items: { label: string; to: string; description?: string }[];
}

const DESKTOP_MENUS: Array<DropdownGroup | { label: string; to: string; items?: undefined }> = [
  {
    label: 'About',
    to: '/about',
    items: [
      { label: 'About Overview', to: '/about', description: 'Organisation profile and priorities' },
      { label: 'Our Story', to: '/about/our-story', description: 'History and community milestones' },
      { label: 'Vision & Mission', to: '/about/mission-vision', description: 'Purpose, values, and objectives' },
      { label: 'Leadership', to: '/about/leadership', description: 'Executive and programme leads' },
      { label: 'Governance', to: '/about/governance', description: 'Board oversight and accountability' },
      { label: 'Where We Work', to: '/about/locations', description: 'Operating regions and hubs' },
      { label: 'Contact', to: '/contact', description: 'Office channels and enquiries' },
    ],
  },
  {
    label: 'Programmes',
    to: '/programmes',
    items: [
      { label: 'All Programmes', to: '/programmes' },
      { label: 'Education', to: '/programmes/education' },
      { label: 'Livelihoods', to: '/programmes/livelihoods' },
      { label: 'Women Empowerment', to: '/programmes/women-empowerment' },
      { label: 'Youth Development', to: '/programmes/youth-development' },
      { label: 'Health', to: '/programmes/health' },
      { label: 'Humanitarian Assistance', to: '/programmes/humanitarian-assistance' },
    ],
  },
  {
    label: 'Impact',
    to: '/impact',
  },
  {
    label: 'Resources',
    to: '/resources',
    items: [
      { label: 'News', to: '/news' },
      { label: 'Events', to: '/events' },
      { label: 'Annual Reports', to: '/resources/annual-reports' },
      { label: 'Publications', to: '/resources/publications' },
      { label: 'Policies', to: '/policies' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Safeguarding', to: '/safeguarding' },
      { label: 'Report a Concern', to: '/report-concern' },
    ],
  },
  {
    label: 'Get Involved',
    to: '/volunteer',
    items: [
      { label: 'Donate', to: '/donate' },
      { label: 'Volunteer', to: '/volunteer' },
      { label: 'Become a Partner', to: '/partners' },
      { label: 'Sponsor a Programme', to: '/sponsor' },
      { label: 'Careers', to: '/careers' },
    ],
  },
];

export function SiteHeader() {
  const { settings } = useSite();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('About');
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#102B46] focus:border focus:border-slate-300"
      >
        Skip to content
      </a>

      <div ref={navRef} className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <Link
          to="/"
          className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0"
          style={{ color: 'var(--brand-primary)' }}
        >
          <span className="hidden sm:inline">{settings.orgName}</span>
          <span className="sm:hidden">{settings.orgAbbreviation}</span>
        </Link>

        {/* Zone 2: 5 concise single-line links with accessible dropdown menus */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {DESKTOP_MENUS.map((menu) => {
            if (!menu.items) {
              return (
                <NavLink
                  key={menu.label}
                  to={menu.to}
                  className={({ isActive }) =>
                    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b pb-0.5 ${
                      isActive
                        ? 'text-[#102B46] border-[#16856B]'
                        : 'text-slate-600 border-transparent hover:text-[#102B46]'
                    }`
                  }
                >
                  {menu.label}
                </NavLink>
              );
            }

            const isExpanded = openMenu === menu.label;
            const isChildActive = menu.items.some(
              (item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`),
            );

            return (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(menu.label)}
                onMouseLeave={() => setOpenMenu((cur) => (cur === menu.label ? null : cur))}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu((cur) => (cur === menu.label ? null : menu.label))}
                  className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-2 border-b transition-colors ${
                    isChildActive || isExpanded
                      ? 'text-[#102B46] border-[#16856B]'
                      : 'text-slate-600 border-transparent hover:text-[#102B46]'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div
                    role="menu"
                    aria-label={`${menu.label} submenu`}
                    className="absolute left-0 top-full pt-1 w-64 z-50"
                  >
                    <div className="bg-white border border-slate-200 shadow-lg py-2">
                      {menu.items.map((item) => (
                        <Link
                          key={item.to}
                          role="menuitem"
                          to={item.to}
                          onClick={() => setOpenMenu(null)}
                          className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#F5F7FA] ${
                            location.pathname === item.to
                              ? 'text-[#16856B] font-medium'
                              : 'text-[#102B46]'
                          }`}
                        >
                          <span className="block">{item.label}</span>
                          {item.description && (
                            <span className="block text-xs text-slate-500 mt-0.5">{item.description}</span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/donate"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            Donate
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#102B46] hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[80vh] overflow-y-auto px-6 py-4 space-y-2">
          {DESKTOP_MENUS.map((menu) => {
            if (!menu.items) {
              return (
                <Link
                  key={menu.label}
                  to={menu.to}
                  className="block py-3 text-base font-medium text-[#102B46] border-b border-slate-100"
                >
                  {menu.label}
                </Link>
              );
            }
            const expanded = mobileExpanded === menu.label;
            return (
              <div key={menu.label} className="border-b border-slate-100">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setMobileExpanded((cur) => (cur === menu.label ? null : menu.label))}
                  className="w-full py-3 flex items-center justify-between text-base font-medium text-[#102B46]"
                >
                  <span>{menu.label}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded && (
                  <div className="pb-3 pl-3 space-y-1">
                    {menu.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block py-2 text-sm text-slate-600 hover:text-[#16856B]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/contact"
            className="block py-3 text-base font-medium text-[#102B46] border-b border-slate-100"
          >
            Contact
          </Link>

          <div className="pt-3 flex flex-col gap-2">
            <Link
              to="/donate"
              className="w-full py-3 text-center text-sm font-medium text-white"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              Donate
            </Link>
            <Link
              to="/login"
              className="w-full py-2.5 text-center text-sm font-medium text-slate-600"
            >
              Staff Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
