import { useEffect } from 'react';
import { useSite } from '../context/SiteContext';

export function PageMeta({ title, description }: { title: string; description?: string }) {
  const { settings } = useSite();

  useEffect(() => {
    document.title = `${title} — ${settings.orgName}`;
    const desc = description || settings.seoDescription;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${title} — ${settings.orgName}`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
  }, [title, description, settings.orgName, settings.seoDescription]);

  return null;
}
