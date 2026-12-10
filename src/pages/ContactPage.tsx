import React, { useEffect } from 'react';
import { Mail, Instagram, ArrowUpRight, Send, CheckCircle2 } from 'lucide-react';
import { getSiteConfig } from '@/lib/data';
import { updatePageSeo, getBreadcrumbSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';

export const ContactPage: React.FC = () => {
  const site = getSiteConfig();

  useEffect(() => {
    updatePageSeo({
      title: 'Contact Us & Submit an AI Tool | The Future Guy AI',
      description:
        'Get in touch with The Future Guy AI team. Submit an AI tool for directory inclusion or discuss brand partnerships.',
      canonical: '/contact',
      jsonLd: getBreadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Contact', url: '/contact' },
      ]),
    });
  }, [site]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Breadcrumbs items={[{ label: 'Contact', href: '/contact' }]} />

      {/* White Bento Header */}
      <header className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-10 space-y-3">
        <h1 className="text-3xl sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111318] dark:text-[#F4F5F8]">
          Get in Touch
        </h1>
        <p className="text-[15.5px] sm:text-[17px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
          Whether you want to submit a new artificial intelligence tool, suggest a prompt workflow, or discuss brand partnerships, we would love to hear from you.
        </p>
      </header>

      {/* Direct Contact Methods */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="bg-white dark:bg-[#111318] rounded-[24px] p-6 space-y-3.5">
          <div className="w-10 h-10 rounded-[14px] bg-[#E6ECFF] dark:bg-[#182348] flex items-center justify-center text-[#2B59FF] dark:text-[#9DB7FF]">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-[18px] font-semibold text-[#111318] dark:text-[#F4F5F8]">
            Direct Editorial Email
          </h2>
          <p className="text-[14px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
            For press releases, tool submissions, and partnership inquiries:
          </p>
          <a
            href={`mailto:${site.contactEmail}?subject=Tool%20Submission%20/%20Inquiry%20for%20The%20Future%20Guy%20AI`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E6ECFF] dark:bg-[#182348] text-[#1F3FC2] dark:text-[#9DB7FF] text-[13.5px] font-semibold hover:bg-[#2B59FF] hover:text-white transition-colors"
          >
            <span>{site.contactEmail}</span>
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Instagram DM */}
        <div className="bg-[#111318] text-white rounded-[24px] p-6 space-y-3.5 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 w-32 h-32 rounded-full border-[24px] border-[#2B59FF]/60"
          />
          <div className="relative z-10 space-y-3.5">
            <div className="w-10 h-10 rounded-[14px] bg-[#222329] flex items-center justify-center text-[#9DB7FF]">
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-[18px] font-semibold text-white">
              Instagram Message
            </h2>
            <p className="text-[14px] text-[#A3A6AF] leading-relaxed">
              For fast queries, feedback, or community questions, message us on Instagram:
            </p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111318] text-[13.5px] font-semibold hover:bg-[#E6ECFF] transition-colors"
            >
              <span>{site.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#2B59FF]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Tool Submission Guidelines */}
      <section className="bg-white dark:bg-[#111318] rounded-[28px] p-7 sm:p-9 space-y-5">
        <div className="space-y-2.5">
          <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]">
            How to Submit Your AI Tool for Listing
          </h2>
          <p className="text-[14.5px] text-[#62666F] dark:text-[#A3A6AF] leading-relaxed">
            We welcome submissions from bootstrapped founders and enterprise AI labs alike. To expedite review, please include the following in your email to{' '}
            <code className="px-2 py-0.5 rounded-md bg-[#F4F5F8] dark:bg-[#181B22] text-[#111318] dark:text-[#F4F5F8] font-mono text-[13.5px]">
              {site.contactEmail}
            </code>
            :
          </p>
        </div>

        <ul className="rounded-[18px] bg-[#F4F5F8] dark:bg-[#181B22] p-5 space-y-3 text-[14px] text-[#3A3D46] dark:text-[#D4D6DC]">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Official tool name and production website URL (no unlaunched coming-soon pages).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Specific category (e.g. Coding, Image Generation, Automation).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>Transparent pricing tier details (Free tier, trial, or subscription cost).</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span>High-resolution vector SVG or transparent PNG logo.</span>
          </li>
        </ul>
      </section>
    </div>
  );
};
