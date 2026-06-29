'use client';

import { useState } from 'react';
import HeroCounter from '../lib/components/HeroCounter';
import DataSection from '../lib/components/DataSection';
import {
  entries,
  correlations,
  headlineNumber,
  headlineUnit,
  headlineLabel,
  subtitle,
  lede,
  narrativeParagraphs,
} from '../lib/data';

export default function Home() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [expandedParagraph, setExpandedParagraph] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <article className="max-w-[680px] mx-auto px-5 py-16">
        {/* Hero */}
        <header className="mb-12">
          <h1 className="text-5xl font-serif font-bold text-gray-900 leading-tight">
            Your Mood Pattern
          </h1>
          <p className="text-xl text-gray-500 mt-3 font-serif italic">
            {subtitle}
          </p>
          <HeroCounter
            number={headlineNumber}
            unit={headlineUnit}
            label={headlineLabel}
          />
          <p className="text-lg text-gray-700 leading-relaxed font-serif mt-6">
            {lede}
          </p>
        </header>

        {/* Narrative */}
        <div className="space-y-6">
          {narrativeParagraphs.map((para, i) => (
            <div key={i}>
              <p className="text-base text-gray-800 leading-[1.8] font-serif">
                {para}
              </p>
              {i === 1 && (
                <button
                  onClick={() =>
                    setExpandedParagraph(expandedParagraph === i ? null : i)
                  }
                  className="text-sm text-blue-600 hover:text-blue-800 mt-1 underline underline-offset-2 transition-colors"
                >
                  {expandedParagraph === i
                    ? 'Show less'
                    : 'See the social time data'}
                </button>
              )}
              {expandedParagraph === i && i === 1 && (
                <div className="mt-3 p-4 bg-white rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600 font-serif">
                    On zero-social days (May 15, 18), your mood averaged 2.5. 
                    On days with 2+ hours of social time, your mood averaged 7.2. 
                    That is a 4.7-point gap — larger than the caffeine effect.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Inline Timeline */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Your Week at a Glance</h3>
          <div className="space-y-2">
            {entries.map((entry) => (
              <div key={entry.date} className="flex items-center gap-3 text-sm">
                <span className="w-24 text-gray-500 font-mono text-xs">
                  {entry.date.slice(5)}
                </span>
                <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      entry.mood >= 7
                        ? 'bg-green-400'
                        : entry.mood >= 5
                        ? 'bg-yellow-400'
                        : 'bg-red-400'
                    }`}
                    style={{ width: `${entry.mood * 10}%` }}
                  />
                </div>
                <span className="w-8 text-right font-mono text-gray-600">
                  {entry.mood}
                </span>
                <span className="text-gray-400 text-xs">
                  {entry.tags.slice(0, 2).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Data Section */}
        <DataSection correlations={correlations} />

        {/* Methodology Toggle */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="text-sm text-gray-500 hover:text-gray-700 underline underline-offset-2 transition-colors"
          >
            {showMethodology ? 'Hide methodology' : 'Show methodology'}
          </button>
          {showMethodology && (
            <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600 font-serif leading-relaxed">
                Mood is self-reported on a 1–10 scale each evening. Contextual tags are logged 
                throughout the day. Correlations use Pearson&apos;s r with a minimum of 5 data points 
                per variable. This is a personal experiment, not clinical research — patterns may 
                shift with more data. Data is stored locally and never sent to a server.
              </p>
            </div>
          )}
        </div>

        {/* Attribution */}
        <p className="text-xs text-gray-400 mt-10 font-serif">
          Based on the approach described in{' '}
          <a
            href="https://vibemill.dev/synthetic/mental_health/20617af8"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-gray-600 transition-colors"
          >
            this article
          </a>
          . Data is simulated for demonstration.
        </p>
      </article>
    </main>
  );
}
// not sure why
