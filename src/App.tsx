/**
 * @deprecated AI-toolbox is deprecated and archived.
 * Creator ideation, drafting, approval, and multi-channel publishing have been
 * consolidated into https://github.com/shivbhoj/niche-scouter.
 */
import React from 'react';

const NICHE_SCOUTER_URL = 'https://github.com/shivbhoj/niche-scouter';

const App: React.FC = () => (
  <main className="bg-gray-900 min-h-screen text-white flex items-center justify-center p-8">
    <div className="max-w-xl border border-gray-800 rounded-lg p-8 bg-gray-950">
      <div className="text-xs uppercase tracking-widest text-amber-400 mb-3">
        Deprecated Repository
      </div>
      <h1 className="text-2xl font-bold mb-4">AI Toolbox has moved to Niche Scouter</h1>
      <p className="text-gray-300 leading-relaxed mb-6">
        This prototype is archived and no longer maintained. The end-to-end creator workflow
        — from unlocked niche reports to rich-text drafting, channel formatting, approval, and
        publishing — is now owned by <strong>niche-scouter</strong>.
      </p>
      <a
        href={NICHE_SCOUTER_URL}
        className="inline-block px-5 py-2.5 rounded-full bg-white text-gray-900 font-medium text-sm"
      >
        Open shivbhoj/niche-scouter →
      </a>
    </div>
  </main>
);

export default App;
