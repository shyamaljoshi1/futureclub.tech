import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layers, Wrench, Sparkles } from 'lucide-react';
import {
  getCollectionBySlug,
  getCollectionTools,
  getCollectionPrompts,
} from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ToolCard } from '@/components/tools/ToolCard';
import { PromptCard } from '@/components/prompts/PromptCard';
import { AdSlot } from '@/components/ads/AdSlot';
import { formatReadableDate } from '@/lib/design';

export const CollectionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const collection = getCollectionBySlug(slug || '');
  const detailsAdSlot = import.meta.env.VITE_ADSENSE_SLOT_DETAILS;

  useEffect(() => {
    if (!collection) {
      navigate('/collections', { replace: true });
      return;
    }

    updatePageSeo({
      title: collection.seo.title,
      description: collection.seo.description,
      canonical: `/collections/${collection.slug}`,
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Collections', url: '/collections' },
        { name: collection.title, url: `/collections/${collection.slug}` },
      ]),
    });
  }, [collection, navigate]);

  if (!collection) return null;

  const tools = getCollectionTools(collection);
  const prompts = getCollectionPrompts(collection);

  return (
    <div className="space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Collections', href: '/collections' },
          { label: collection.title, href: `/collections/${collection.slug}` },
        ]}
      />

      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-11">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="fc-pill bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Curated Collection</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-[42px] font-semibold text-[#111318] dark:text-[#F4F5F8] tracking-[-0.03em] leading-[1.1]">
            {collection.title}
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
            {collection.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC]">
              {tools.length} Tools included
            </span>
            <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC]">
              {prompts.length} Prompts included
            </span>
            <span className="fc-pill bg-[#F4F5F8] dark:bg-[#181B22] text-[#62666F] dark:text-[#A3A6AF]">
              Published {formatReadableDate(collection.publishedAt)}
            </span>
          </div>
        </div>
      </header>

      {/* Included Tools */}
      {tools.length > 0 && (
        <section aria-labelledby="collection-tools-heading" className="space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-[12px] bg-[#E6ECFF] dark:bg-[#182348] text-[#2B59FF] dark:text-[#9DB7FF] flex items-center justify-center">
              <Wrench className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2
              id="collection-tools-heading"
              className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]"
            >
              Featured Tools in this Collection
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* AdSlot between tools and prompts */}
      {detailsAdSlot && <AdSlot slotId={detailsAdSlot} label="Featured Solution" />}

      {/* Included Prompts */}
      {prompts.length > 0 && (
        <section aria-labelledby="collection-prompts-heading" className="space-y-5 pt-2">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-[12px] bg-[#111318] dark:bg-[#181B22] text-[#9DB7FF] flex items-center justify-center">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2
              id="collection-prompts-heading"
              className="text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-[#F4F5F8]"
            >
              Accompanying Prompt Workflows
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prompts.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
