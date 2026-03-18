'use client';
import { useState } from 'react';
import { reviews, platformIcons } from '@/data/reviews';

export default function ReviewsPage() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'responded' | 'flagged'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  let filtered = reviews;
  if (filter === 'pending') filtered = reviews.filter(r => !r.responded);
  if (filter === 'responded') filtered = reviews.filter(r => r.responded);
  if (filter === 'flagged') filtered = reviews.filter(r => r.flagged);

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Reviews</h1>
          <p className="text-sm text-gray-500">Manage and respond to customer reviews across all platforms</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {(['all', 'pending', 'responded', 'flagged'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${filter === f ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-white text-gray-600 border border-gray-200'}`}>
            {f === 'all' && `All (${reviews.length})`}
            {f === 'pending' && `Pending (${reviews.filter(r => !r.responded).length})`}
            {f === 'responded' && `Responded (${reviews.filter(r => r.responded).length})`}
            {f === 'flagged' && `Flagged (${reviews.filter(r => r.flagged).length})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(r => (
          <div key={r.id} className={`bg-white rounded-2xl p-5 border shadow-sm ${r.flagged ? 'border-red-200' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">{r.avatar}</div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800">{r.author}</span>
                    <span className="text-sm">{platformIcons[r.platform]}</span>
                    <span className="text-xs text-gray-400 capitalize">{r.platform}</span>
                    {r.flagged && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Flagged</span>}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-yellow-500 text-sm">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                r.sentiment === 'positive' ? 'bg-emerald-100 text-emerald-600' :
                r.sentiment === 'negative' ? 'bg-red-100 text-red-600' :
                'bg-gray-100 text-gray-600'
              }`}>{r.sentiment}</span>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed mb-3">{r.text}</p>

            {r.responded ? (
              <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                <p className="text-xs text-emerald-700 font-semibold mb-1">Response sent</p>
                <p className="text-xs text-emerald-600">Your response was published on {r.date}</p>
              </div>
            ) : (
              <div>
                {r.aiResponse && (
                  <div className="mb-3">
                    <button onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                      className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <span>✨</span> {expandedId === r.id ? 'Hide' : 'View'} AI-Generated Response
                    </button>
                    {expandedId === r.id && (
                      <div className="mt-2 bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                        <p className="text-xs text-gray-500 mb-2 font-semibold">AI Draft (powered by Gemini):</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{r.aiResponse}</p>
                        <div className="flex gap-2 mt-3">
                          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-emerald-700">Approve & Send</button>
                          <button className="bg-white text-gray-600 px-4 py-2 rounded-lg text-xs font-semibold border border-gray-200">Edit Response</button>
                          <button className="bg-white text-gray-600 px-4 py-2 rounded-lg text-xs font-semibold border border-gray-200">Regenerate</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                <div className="flex gap-2">
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-semibold">
                    {r.aiResponse ? 'Write Custom Response' : 'Generate AI Response'}
                  </button>
                  {!r.flagged && <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-xs font-semibold">Flag for Review</button>}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
