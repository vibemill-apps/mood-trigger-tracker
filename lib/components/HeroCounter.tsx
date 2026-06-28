'use client';

import { useState } from 'react';

interface HeroCounterProps {
  number: number;
  unit: string;
  label: string;
}

export default function HeroCounter({ number, unit, label }: HeroCounterProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="my-8">
      <div className="flex items-baseline gap-2">
        <span className="text-7xl font-bold tracking-tight text-gray-900">
          {number}
          <span className="text-4xl font-normal text-gray-500 ml-1">{unit}</span>
        </span>
      </div>
      <p className="text-xl text-gray-600 mt-2 font-serif italic">{label}</p>
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-sm text-blue-600 hover:text-blue-800 mt-1 underline underline-offset-2 transition-colors"
      >
        {expanded ? 'Show less' : 'How is this calculated?'}
      </button>
      {expanded && (
        <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 font-serif leading-relaxed">
            This percentage represents the proportion of days where your mood score fell below 5 
            (your personal midpoint) in the tracked period. It is calculated by comparing your 
            daily mood against your own baseline — not a population average.
          </p>
        </div>
      )}
    </div>
  );
}
