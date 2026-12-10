import React, { useState } from 'react';
import { Copy, Check, Sliders, Sparkles } from 'lucide-react';
import { trackPromptCopy } from '@/lib/analytics';

const PRESETS = [
  {
    id: 'linkedin',
    label: 'LinkedIn Hook and Post',
    model: 'ChatGPT / Claude',
    defaultTopic: 'Why 90% of automation projects fail before month 3',
    template: (topic: string, tone: string, length: string) =>
      `Act as a technology ghostwriter on LinkedIn.\n\nTopic: ${topic}\nTone: ${tone}\nTarget Length: ${length}\n\nGuidelines:\n1. Hook: Write a punchy opening line under 12 words challenging popular consensus.\n2. Story: Present the specific mistake or metric that caused this.\n3. Tactical: Give 3 clear action bullets.\n4. Call to action: End with a genuine question to invite peer debate.\n5. Avoid buzzwords and passive voice.`,
  },
  {
    id: 'code-review',
    label: 'Senior Architect Code Audit',
    model: 'Claude 3.5 Sonnet',
    defaultTopic: 'Audit React server components for memory leaks and race conditions',
    template: (topic: string, tone: string) =>
      `Act as a Principal Staff Software Architect.\n\nObjective: ${topic}\nTone: ${tone}\n\nReview Framework:\n1. Architectural Fit: Evaluate system scalability and failure modes.\n2. Security and Edge Cases: Identify memory leaks, race conditions, and unhandled null states.\n3. Algorithmic Complexity: Time and space analysis.\n4. Refactored Solution: Provide drop-in TypeScript implementation with comments.`,
  },
  {
    id: 'midjourney',
    label: '35mm Film Portrait',
    model: 'Midjourney v6.1',
    defaultTopic: 'architect in concrete studio wearing minimalist charcoal knit sweater',
    template: (topic: string, tone: string) =>
      `Candid editorial 35mm documentary portrait of ${topic}, photographed on Kodak Portra 400 with a Leica M6 and 50mm f/1.4 lens. Atmosphere: ${tone}. Authentic skin pores, fine film grain, natural window lighting, creamy bokeh --ar 4:5 --style raw --v 6.1`,
  },
];

export const PromptPlayground: React.FC = () => {
  const [activePreset, setActivePreset] = useState(PRESETS[0]);
  const [topic, setTopic] = useState(PRESETS[0].defaultTopic);
  const [tone, setTone] = useState('Pragmatic and direct');
  const [length, setLength] = useState('Short (under 180 words)');
  const [copied, setCopied] = useState(false);

  const generatedPrompt = activePreset.template(topic, tone, length);
  const wordCount = generatedPrompt.trim().split(/\s+/).length;
  const estimatedTokens = Math.round(wordCount * 1.35);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(generatedPrompt);
    }
    setCopied(true);
    trackPromptCopy(activePreset.id, activePreset.label);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePresetChange = (preset: typeof PRESETS[0]) => {
    setActivePreset(preset);
    setTopic(preset.defaultTopic);
  };

  return (
    <section aria-labelledby="live-optimizer-heading" className="my-12">
      <div
        data-ui="playground-box"
        className="rounded-[28px] bg-white dark:bg-[#111318] border border-transparent dark:border-[#252832] overflow-hidden transition-colors"
      >
        {/* Header bar */}
        <div className="px-6 py-5 border-b border-[#EEF0F3] dark:border-[#252832] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-[14px] bg-[#2B59FF] text-white flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h3
                id="live-optimizer-heading"
                className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#111318] dark:text-[#F4F5F8]"
              >
                Live Prompt Synthesizer and Token Calculator
              </h3>
              <p className="text-xs sm:text-sm text-[#62666F] dark:text-[#A3A6AF]">
                Interactive testing workbench: adjust parameters to assemble a verified prompt
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="inline-flex items-center h-7 px-3 rounded-full text-xs font-semibold bg-[#E6ECFF] text-[#1F3FC2] dark:bg-[#182348] dark:text-[#9DB7FF]">
              ~{estimatedTokens} tokens
            </span>
            <span className="inline-flex items-center h-7 px-3 rounded-full text-xs font-semibold bg-[#F4F5F8] text-[#3A3D46] dark:bg-[#181B22] dark:text-[#D4D6DC]">
              {wordCount} words
            </span>
          </div>
        </div>

        {/* Content Body: Split controls + preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="lg:col-span-5 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#EEF0F3] dark:border-[#252832]">
            {/* Presets */}
            <div>
              <label className="block text-xs font-semibold text-[#62666F] dark:text-[#A3A6AF] mb-2.5">
                1. Select Workflow
              </label>
              <div className="grid grid-cols-1 gap-2">
                {PRESETS.map((p) => {
                  const isActive = activePreset.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handlePresetChange(p)}
                      className={`w-full text-left px-4 py-3 rounded-[16px] text-xs sm:text-[13px] transition-colors flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#111318] text-white dark:bg-[#2B59FF] dark:text-white font-semibold'
                          : 'bg-[#F4F5F8] dark:bg-[#181B22] text-[#3A3D46] dark:text-[#D4D6DC] hover:bg-[#E6E8EE] dark:hover:bg-[#22252F]'
                      }`}
                    >
                      <span>{p.label}</span>
                      <span
                        className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium whitespace-nowrap ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'bg-white dark:bg-[#111318] text-[#62666F] dark:text-[#A3A6AF]'
                        }`}
                      >
                        {p.model}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Topic Input */}
            <div>
              <label
                htmlFor="topic-input"
                className="block text-xs font-semibold text-[#62666F] dark:text-[#A3A6AF] mb-2"
              >
                2. Specific Topic or Subject
              </label>
              <input
                id="topic-input"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter custom context or subject..."
                className="w-full h-11 px-4 text-sm rounded-[16px] bg-[#F4F5F8] dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] placeholder-[#8A8E98] focus:outline-none focus:border-[#2B59FF]"
              />
            </div>

            {/* Tone Selector */}
            <div>
              <label
                htmlFor="tone-select"
                className="text-xs font-semibold text-[#62666F] dark:text-[#A3A6AF] mb-2 flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                <span>3. Desired Tone</span>
              </label>
              <select
                id="tone-select"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full h-11 px-4 text-sm rounded-[16px] bg-[#F4F5F8] dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] focus:outline-none focus:border-[#2B59FF]"
              >
                <option value="Pragmatic and direct">Pragmatic and direct</option>
                <option value="Analytical and rigorous">Analytical and rigorous</option>
                <option value="Narrative and reflective">Narrative and reflective</option>
                <option value="Technical and concise">Technical and concise</option>
              </select>
            </div>

            {activePreset.id === 'linkedin' && (
              <div>
                <label
                  htmlFor="length-select"
                  className="block text-xs font-semibold text-[#62666F] dark:text-[#A3A6AF] mb-2"
                >
                  4. Length Limit
                </label>
                <select
                  id="length-select"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full h-11 px-4 text-sm rounded-[16px] bg-[#F4F5F8] dark:bg-[#181B22] border border-[#E2E4EA] dark:border-[#252832] text-[#111318] dark:text-[#F4F5F8] focus:outline-none focus:border-[#2B59FF]"
                >
                  <option value="Short (under 150 words)">Short (under 150 words)</option>
                  <option value="Medium (200-250 words)">Medium (200-250 words)</option>
                  <option value="Long-form story (350 words)">Long-form story (350 words)</option>
                </select>
              </div>
            )}
          </div>

          {/* Generated Code / Prompt View */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-[#F4F5F8]/60 dark:bg-[#0B0D12]/40">
            <div className="rounded-[20px] bg-[#111318] dark:bg-[#0B0D12] border border-[#252832] p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[#9DB7FF]">
                  <span className="w-2 h-2 rounded-full bg-[#2B59FF]" aria-hidden="true" />
                  <span>Ready prompt</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`inline-flex items-center gap-1.5 h-8 px-4 text-xs font-semibold rounded-full transition-colors ${
                    copied
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-white text-[#111318] hover:bg-[#E6ECFF]'
                  }`}
                  aria-label="Copy generated prompt"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Prompt</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="text-xs sm:text-[13px] font-mono text-[#F4F5F8] whitespace-pre-wrap leading-relaxed overflow-x-auto max-h-[320px]">
                {generatedPrompt}
              </pre>
            </div>

            <p className="mt-4 text-xs text-[#62666F] dark:text-[#A3A6AF]">
              Tip: Paste into {activePreset.model} directly. You can edit the text before or after pasting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
