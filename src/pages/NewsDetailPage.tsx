import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { PageMeta } from '../components/PageMeta';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { posts } = useSite();

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 space-y-4">
        <PageMeta title="Article not found" />
        <h1 className="font-display text-3xl font-medium text-[#102B46]">Article not found</h1>
        <p className="text-sm text-slate-600">This news article may have been unpublished or moved.</p>
        <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-[#16856B]">
          <ArrowLeft className="w-4 h-4" />
          Back to all news
        </Link>
      </div>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="bg-white">
      <PageMeta title={post.title} description={post.excerpt} />

      <section className="bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-6 py-12 lg:py-16 space-y-6">
          <Breadcrumbs items={[{ label: 'News', to: '/news' }, { label: post.title }]} />
          <div className="space-y-3">
            <p className="text-xs text-[#16856B] font-medium">
              {post.category} · {post.publishedDate} · {post.author}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight text-[#102B46]">
              {post.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">{post.excerpt}</p>
          </div>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-6 py-14 lg:py-18 space-y-8">
        {post.imageUrl && (
          <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
            <SafeImage
              src={post.imageUrl}
              alt={post.title}
              fallbackTitle={post.title}
              fallbackCategory={post.category}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="max-w-2xl space-y-5 text-base sm:text-lg text-slate-700 leading-relaxed">
          {post.body.split('\n\n').map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-200 flex items-center justify-between gap-4">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-[#102B46] hover:text-[#16856B]">
            <ArrowLeft className="w-4 h-4" />
            All news articles
          </Link>
          <Link to="/contact" className="text-sm font-medium text-[#16856B] hover:underline">
            Media & press enquiries
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#F5F7FA] border-t border-slate-200">
          <div className="max-w-4xl mx-auto px-6 py-12 space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#102B46]">More updates</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  className="bg-white border border-slate-200 p-5 space-y-2 hover:border-[#16856B] transition-colors"
                >
                  <p className="text-xs text-slate-500">{item.category} · {item.publishedDate}</p>
                  <h3 className="font-display text-lg font-medium text-[#102B46]">{item.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
