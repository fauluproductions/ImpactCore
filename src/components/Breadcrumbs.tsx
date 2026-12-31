import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({
  items,
  tone = 'light',
}: {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}) {
  const linkClass =
    tone === 'dark'
      ? 'text-white/75 hover:text-white transition-colors'
      : 'text-slate-500 hover:text-[#102B46] transition-colors';
  const currentClass = tone === 'dark' ? 'text-white font-medium' : 'text-[#102B46] font-medium';
  const sepClass = tone === 'dark' ? 'text-white/40' : 'text-slate-300';

  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className={linkClass}>
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronRight className={`w-3.5 h-3.5 ${sepClass}`} aria-hidden="true" />
              {item.to && !isLast ? (
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className={currentClass}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
