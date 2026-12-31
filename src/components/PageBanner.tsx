import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { SafeImage } from './SafeImage';

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  imageUrl?: string;
  imageAlt?: string;
  variant?: 'navy' | 'canvas' | 'split';
}

export function PageBanner({
  kicker,
  title,
  description,
  breadcrumbs,
  imageUrl,
  imageAlt,
  variant = 'canvas',
}: PageBannerProps) {
  if (variant === 'navy') {
    return (
      <section
        className="text-white border-b border-white/10"
        style={{ backgroundColor: 'var(--brand-primary)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20 space-y-6">
          <Breadcrumbs items={breadcrumbs} tone="dark" />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium text-[#F4B942]">{kicker}</p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-white">
              {title}
            </h1>
            <p className="text-base text-white/80 leading-relaxed max-w-2xl">{description}</p>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'split' && imageUrl) {
    return (
      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-6">
          <Breadcrumbs items={breadcrumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-xs font-medium text-[#16856B]">{kicker}</p>
              <h1
                className="font-display text-4xl sm:text-5xl font-medium leading-tight"
                style={{ color: 'var(--brand-primary)' }}
              >
                {title}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{description}</p>
            </div>
            <div className="lg:col-span-6 aspect-[16/10] bg-slate-200 overflow-hidden">
              <SafeImage
                src={imageUrl}
                alt={imageAlt || title}
                fallbackTitle={title}
                fallbackCategory={kicker}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F7FA] border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 py-14 lg:py-18 space-y-6">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-medium text-[#16856B]">{kicker}</p>
          <h1
            className="font-display text-4xl sm:text-5xl font-medium leading-tight"
            style={{ color: 'var(--brand-primary)' }}
          >
            {title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl">{description}</p>
        </div>
      </div>
    </section>
  );
}
