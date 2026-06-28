'use client';

import { useState } from 'react';
import { Correlation } from '@/lib/data';

interface DataSectionProps {
  correlations: Correlation[];
}

export default function DataSection({ correlations }: DataSectionProps) {
  const [selectedCorrelation, setSelectedCorrelation] = useState<number | null>(null);

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Triggers — Ranked by Impact</h2>
      <p className="text-sm text-gray-500 mb-6 font-serif">
        Correlation coefficients range from -1 (strong negative) to +1 (strong positive). 
        Click any row to see the data behind it.
      </p>
      <div className="space-y-3">
        {correlations.map((corr, i) => (
          <div key={i}>
            <button
              onClick={() => setSelectedCorrelation(selectedCorrelation === i ? null : i)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedCorrelation === i
                  ? 'border-blue-400 bg-blue-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-900">{corr.factor}</span>
                <span className={`text-lg font-bold ${
                  corr.coefficient < -0.5 ? 'text-red-500' : 'text-green-500'
                }`}>
                  {corr.coefficient > 0 ? '+' : ''}{corr.coefficient.toFixed(2)}
                </span>
              </div>
            </button>
            {selectedCorrelation === i && (
              <div className="ml-4 mt-2 p-3 bg-white rounded-b-lg border-l-2 border-blue-400">
                <p className="text-sm text-gray-600 font-serif leading-relaxed">
                  {corr.description}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-6 font-serif italic">
        Based on 10 daily entries from May 12–21, 2025. Correlations are computed using Pearson’s r.
        Sample size is small — these are directional insights, not clinical conclusions.
      </p>
    </div>
  );
}
