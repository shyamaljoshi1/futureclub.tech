import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  User,
  ExternalLink,
  Share2,
  Check,
  Tag,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { getNewsBySlug, getRelatedNews } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { NewsCard } from '@/components/news/NewsCard';

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getNewsBySlug(slug) : undefined;
  const relatedNews = slug ? getRelatedNews(slug, 3) : [];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;

    updatePageSeo({
      title: article.seo.title,
      description: article.seo.description,
      canonical: `/news/${article.slug}`,
      jsonLd: [
        getBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'AI News', url: '/news' },
          { name: article.title, url: `/news/${article.slug}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.summary,
          image: [article.coverImage],
          datePublished: article.publishedAt,
          author: {
            '@type': 'Person',
            name: article.author,
          },
        },
      ],
    });
  }, [article]);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto my-12 bg-white dark:bg-[#111318] rounded-[28px] p-10 text-center space-y-4 border border-[#E2E4EA] dark:border-[#252832]">
        <h1 className="text-2xl font-semibold text-[#111318] dark:text-[#F4F5F8] tracking-[-0.025em]">
          News article not found
        </h1>
        <p className="text-sm text-[#62666F] dark:text-[#A3A6AF]">
          The news item you are looking for does not exist or may have been moved.
        </p>
        <div className="pt-2">
          <Link
            to="/news"
            className="fc-btn bg-[#111318] dark:bg-[#F4F5F8] text-white dark:text-[#111318] hover:opacity-90"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to AI News</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatPublishDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  // Render inline markdown formatting (links, bold, code, italics)
  const renderFormattedInline = (rawText: string) => {
    const tokenRegex = /(\[[^\]]+\]\([^\s)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
    const parts = rawText.split(tokenRegex);

    return parts.map((part, pIdx) => {
      if (!part) return null;

      // Link: [text](url)
      if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
        const splitIndex = part.indexOf('](');
        const linkText = part.slice(1, splitIndex);
        const linkUrl = part.slice(splitIndex + 2, -1);
        return (
          <a
            key={pIdx}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2B59FF] dark:text-[#9DB7FF] underline hover:text-[#1F3FC2] dark:hover:text-white font-medium"
          >
            {linkText}
          </a>
        );
      }

      // Bold: **text**
      if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
        return (
          <strong key={pIdx} className="font-semibold text-[#111318] dark:text-[#F4F5F8]">
            {part.slice(2, -2)}
          </strong>
        );
      }

      // Code: `code`
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        return (
          <code
            key={pIdx}
            className="font-mono px-1.5 py-0.5 rounded-md bg-[#F4F5F8] dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[13px] text-[#1F3FC2] dark:text-[#9DB7FF]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }

      // Italic: *text*
      if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
        return (
          <em key={pIdx} className="italic text-[#3A3D46] dark:text-[#D4D6DC]">
            {part.slice(1, -1)}
          </em>
        );
      }

      // Regular text
      return <span key={pIdx}>{part}</span>;
    });
  };

  // Render article content paragraphs, headings, and bullet points
  const renderArticleContent = (content: string) => {
    const rawLines = content.split(/\r?\n/);

    type Block =
      | { type: 'heading'; level: number; text: string }
      | { type: 'paragraph'; text: string }
      | { type: 'list'; items: string[] };

    const blocks: Block[] = [];
    let currentList: string[] | null = null;
    let currentParagraph: string[] | null = null;

    const flushList = () => {
      if (currentList && currentList.length > 0) {
        blocks.push({ type: 'list', items: currentList });
        currentList = null;
      }
    };

    const flushParagraph = () => {
      if (currentParagraph && currentParagraph.length > 0) {
        blocks.push({ type: 'paragraph', text: currentParagraph.join(' ') });
        currentParagraph = null;
      }
    };

    for (const rawLine of rawLines) {
      const line = rawLine.trim();

      if (!line) {
        flushList();
        flushParagraph();
        continue;
      }

      // Heading: "### Heading" or "## Heading"
      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        flushList();
        flushParagraph();
        blocks.push({
          type: 'heading',
          level: headingMatch[1].length,
          text: headingMatch[2].trim(),
        });
        continue;
      }

      // Bullets: lines starting with •, -, or *
      const bulletMatch = line.match(/^[•\-\*]\s*(.+)$/);
      if (bulletMatch) {
        flushParagraph();
        if (!currentList) {
          currentList = [];
        }
        currentList.push(bulletMatch[1].trim());
        continue;
      }

      // Regular paragraph text
      flushList();
      if (!currentParagraph) {
        currentParagraph = [];
      }
      currentParagraph.push(line);
    }

    flushList();
    flushParagraph();

    return blocks.map((block, idx) => {
      if (block.type === 'heading') {
        return (
          <h2
            key={idx}
            className="text-xl sm:text-2xl font-semibold text-[#111318] dark:text-[#F4F5F8] pt-6 pb-1 tracking-[-0.025em]"
          >
            {renderFormattedInline(block.text)}
          </h2>
        );
      }

      if (block.type === 'list') {
        return (
          <ul key={idx} className="space-y-3 my-4 pl-1">
            {block.items.map((item, itemIdx) => (
              <li
                key={itemIdx}
                className="flex items-start text-[17px] font-normal text-[#3A3D46] dark:text-[#D4D6DC] leading-[1.68]"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#2B59FF] dark:bg-[#9DB7FF] flex-shrink-0 mr-3.5 mt-[11px]"
                />
                <span className="flex-1 min-w-0">
                  {renderFormattedInline(item)}
                </span>
              </li>
            ))}
          </ul>
        );
      }

      return (
        <p
          key={idx}
          className="text-[17px] font-normal text-[#3A3D46] dark:text-[#D4D6DC] leading-[1.68] my-3.5"
        >
          {renderFormattedInline(block.text)}
        </p>
      );
    });
  };

  return (
    <article className="space-y-6 py-2 sm:py-4 max-w-4xl mx-auto">
      {/* Article Header Bento Card */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-6 sm:p-10 border border-[#E2E4EA] dark:border-[#252832] space-y-5">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: 'AI News', href: '/news' },
            { label: article.title },
          ]}
          className="mb-2"
        />

        {/* Category Pill */}
        <div>
          <span className="fc-pill bg-[#E6ECFF] dark:bg-[#182348] text-[#1F3FC2] dark:text-[#9DB7FF]">
            {article.category}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-semibold text-[#111318] dark:text-[#F4F5F8] leading-[1.12] tracking-[-0.03em]">
          {article.title}
        </h1>

        {/* Lead summary */}
        <p className="text-base sm:text-lg text-[#62666F] dark:text-[#A3A6AF] leading-[1.55] font-medium">
          {article.summary}
        </p>

        {/* Meta Row: Author, Date, Reading Time & Share */}
        <div className="pt-4 border-t border-[#EEF0F3] dark:border-[#1D2028] flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#62666F] dark:text-[#A3A6AF]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="inline-flex items-center font-semibold text-[#111318] dark:text-[#F4F5F8]">
              <User className="w-4 h-4 mr-1.5 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
              {article.author}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center">
              <Clock className="w-4 h-4 mr-1.5 text-[#2B59FF] dark:text-[#9DB7FF]" aria-hidden="true" />
              {formatPublishDate(article.publishedAt)}
            </span>
            {article.readingTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </>
            )}
          </div>

          {/* Share Pill Button */}
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] text-xs font-semibold hover:bg-[#E6E8EE] dark:hover:bg-[#22252F] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Share Article</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Featured Cover Image */}
      <div className="relative aspect-[16/9] w-full rounded-[24px] overflow-hidden bg-[#111318] border border-[#E2E4EA] dark:border-[#252832]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content Body Bento Card */}
      <div className="bg-white dark:bg-[#111318] rounded-[28px] p-6 sm:p-10 border border-[#E2E4EA] dark:border-[#252832] space-y-4">
        {renderArticleContent(article.content)}
      </div>

      {/* Official Source Attribution Bento Box */}
      {article.source && article.source.url && (
        <div className="p-6 sm:p-7 rounded-[24px] bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#62666F] dark:text-[#A3A6AF]">
              Original Source &amp; Attribution
            </span>
            <p className="text-base font-semibold text-[#111318] dark:text-[#F4F5F8]">
              {article.source.name}
            </p>
          </div>
          <a
            href={article.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="fc-btn h-10 px-5 text-xs bg-[#111318] dark:bg-[#F4F5F8] text-white dark:text-[#111318] hover:opacity-90"
          >
            <span>Visit Official Source</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Article Tags */}
      {article.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Tag className="w-4 h-4 text-[#8A8E98] mr-1" aria-hidden="true" />
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center h-7 px-3 rounded-full bg-white dark:bg-[#111318] border border-[#E2E4EA] dark:border-[#252832] text-xs font-medium text-[#62666F] dark:text-[#A3A6AF]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Related News Section */}
      {relatedNews.length > 0 && (
        <section aria-labelledby="related-news-heading" className="pt-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="related-news-heading"
              className="text-2xl sm:text-[28px] font-semibold text-[#111318] dark:text-[#F4F5F8] tracking-[-0.025em]"
            >
              More Recent AI News
            </h2>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B59FF] dark:text-[#9DB7FF] hover:underline flex-shrink-0"
            >
              <span>View all news</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedNews.map((rel) => (
              <NewsCard key={rel.id} article={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
