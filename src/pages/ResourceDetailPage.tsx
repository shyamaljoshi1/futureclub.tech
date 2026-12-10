import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Clock, Tag, ArrowRight, Lightbulb, Instagram } from 'lucide-react';
import { getResourceBySlug, getResources } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema, getArticleSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { AdSlot } from '@/components/ads/AdSlot';
import { formatCategoryLabel, formatReadableDate } from '@/lib/design';

export const ResourceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const resource = getResourceBySlug(slug || '');
  const detailsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_DETAILS;

  useEffect(() => {
    if (!resource) {
      navigate('/resources', { replace: true });
      return;
    }

    updatePageSeo({
      title: resource.seo.title,
      description: resource.seo.description,
      canonical: `/resources/${resource.slug}`,
      ogType: 'article',
      jsonLd: [
        getArticleSchema(resource),
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Resources', url: '/resources' },
          { name: resource.title, url: `/resources/${resource.slug}` },
        ]),
      ],
    });
  }, [resource, navigate]);

  if (!resource) return null;

  const moreResources = getResources()
    .filter((r) => r.id !== resource.id)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Resources', href: '/resources' },
          { label: resource.title, href: `/resources/${resource.slug}` },
        ]}
      />

      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{resource.readTime}</span>
          </span>
          <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC] capitalize">
            <Tag className="w-3 h-3" aria-hidden="true" />
            <span>{formatCategoryLabel(resource.category)}</span>
          </span>
          <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF]">
            Updated {formatReadableDate(resource.publishedAt)}
          </span>
        </div>

        <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.03em] text-[#111318] dark:text-[#F4F5F8] leading-[1.1]">
          {resource.title}
        </h1>

        <p className="text-[16px] sm:text-[18px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
          {resource.description}
        </p>
      </header>

      {/* Article Body Sections */}
      <article className="space-y-4">
        {resource.sections.map((section, idx) => (
          <section
            key={idx}
            className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-5"
          >
            <h2 className="text-[24px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8] leading-[1.2]">
              {section.title}
            </h2>

            <div className="text-[16.5px] text-[#3A3D46] dark:text-[#D4D6DC] leading-[1.7] whitespace-pre-line">
              {section.content}
            </div>

            {section.tips && section.tips.length > 0 && (
              <div className="p-5 rounded-[18px] bg-[#F4F5F8] dark:bg-[#181B22] space-y-3">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-[#2B59FF] dark:text-[#9DB7FF]">
                  <Lightbulb className="w-4 h-4" aria-hidden="true" />
                  <span>Key Principles</span>
                </div>
                <ul className="space-y-2 text-[14px] text-[#3A3D46] dark:text-[#D4D6DC]">
                  {section.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#2B59FF] dark:bg-[#9DB7FF] mt-2 flex-shrink-0"
                      />
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </article>

      {/* AdSlot in article */}
      {detailsAdSlot && <AdSlot slotId={detailsAdSlot} label="Sponsored Reading" />}

      {/* Signal Blue Follow CTA */}
      <div className="rounded-[28px] bg-[#2B59FF] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h3 className="text-[20px] font-semibold">Enjoyed this guide?</h3>
          <p className="text-[14.5px] text-white/90 leading-relaxed">
            We break down real workflows and generative tools every day on our Instagram channel.
          </p>
        </div>
        <a
          href="https://www.instagram.com/thefutureguyy.ai/"
          target="_blank"
          rel="noopener noreferrer"
          className="fc-btn bg-white text-[#111318] hover:bg-[#E6ECFF] flex-shrink-0"
        >
          <Instagram className="w-4 h-4 text-[#2B59FF]" aria-hidden="true" />
          <span>Follow @thefutureguyy.ai</span>
        </a>
      </div>

      {/* Continue Reading Grid */}
      {moreResources.length > 0 && (
        <section className="pt-4 space-y-4">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {moreResources.map((r) => (
              <Link
                key={r.id}
                to={`/resources/${r.slug}`}
                className="group fc-lift flex flex-col justify-between bg-white dark:bg-[#111318] rounded-[24px] p-6 gap-4"
              >
                <div className="space-y-2.5">
                  <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{r.readTime}</span>
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors leading-snug">
                    {r.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between text-[13.5px] font-semibold text-[#111318] dark:text-[#F4F5F8] group-hover:text-[#2B59FF] dark:group-hover:text-[#9DB7FF] transition-colors">
                  <span>Read guide</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] group-hover:bg-[#2B59FF] group-hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
