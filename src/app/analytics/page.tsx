'use client';
import { business } from '@/data/reviews';

export default function AnalyticsPage() {
  const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const monthlyRatings = [4.1, 4.0, 4.2, 4.3, 4.2, 4.5];
  const monthlyVolume = [28, 35, 42, 38, 45, 52];

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
          <p className="text-sm text-gray-500">Deep insights into your review performance</p>
        </div>
        <select className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm">
          <option>Last 6 months</option>
          <option>Last 3 months</option>
          <option>Last 30 days</option>
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Review Growth', value: '+23%', desc: 'vs last period', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Sentiment Score', value: '78%', desc: 'positive', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Avg Response Time', value: '2.4h', desc: '-31% faster', color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'AI Accuracy', value: '94%', desc: 'approved without edits', color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-4 border border-gray-100`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-700 font-semibold mt-1">{s.label}</p>
            <p className="text-[10px] text-gray-500">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Rating Trend (6 Months)</h3>
          <div className="flex items-end justify-between gap-3 h-40">
            {months.map((m, i) => (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-gray-400 font-semibold">{monthlyRatings[i]}</span>
                <div className="w-full bg-gradient-to-t from-emerald-500 to-emerald-300 rounded-t-lg" style={{ height: `${(monthlyRatings[i] / 5) * 100}%` }} />
                <span className="text-[10px] text-gray-500">{m}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Review Volume (6 Months)</h3>
          <div className="flex items-end justify-between gap-3 h-40">
            {months.map((m, i) => (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-gray-400 font-semibold">{monthlyVolume[i]}</span>
                <div className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-lg" style={{ height: `${(monthlyVolume[i] / 60) * 100}%` }} />
                <span className="text-[10px] text-gray-500">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Sentiment Breakdown</h3>
          <div className="space-y-3">
            {[
              { label: 'Positive', pct: 65, color: 'bg-emerald-500' },
              { label: 'Neutral', pct: 20, color: 'bg-gray-400' },
              { label: 'Negative', pct: 15, color: 'bg-red-500' },
            ].map(s => (
              <div key={s.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 font-semibold">{s.label}</span>
                  <span className="text-gray-500">{s.pct}%</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3">
                  <div className={`${s.color} h-3 rounded-full`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Top Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {[
              { word: 'professional', count: 34, sentiment: 'positive' },
              { word: 'friendly', count: 28, sentiment: 'positive' },
              { word: 'clean', count: 25, sentiment: 'positive' },
              { word: 'wait time', count: 18, sentiment: 'negative' },
              { word: 'recommend', count: 22, sentiment: 'positive' },
              { word: 'parking', count: 12, sentiment: 'negative' },
              { word: 'gentle', count: 15, sentiment: 'positive' },
              { word: 'modern', count: 11, sentiment: 'positive' },
              { word: 'billing', count: 8, sentiment: 'negative' },
              { word: 'kids', count: 14, sentiment: 'positive' },
            ].map(k => (
              <span key={k.word} className={`text-xs px-3 py-1.5 rounded-full font-semibold ${
                k.sentiment === 'positive' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'
              }`}>
                {k.word} ({k.count})
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4">Platform Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 text-gray-500 font-semibold text-xs">Platform</th>
                <th className="text-center py-2 text-gray-500 font-semibold text-xs">Rating</th>
                <th className="text-center py-2 text-gray-500 font-semibold text-xs">Reviews</th>
                <th className="text-center py-2 text-gray-500 font-semibold text-xs">Response Rate</th>
                <th className="text-center py-2 text-gray-500 font-semibold text-xs">Trend</th>
              </tr>
            </thead>
            <tbody>
              {business.platforms.map(p => (
                <tr key={p.platform} className="border-b border-gray-50">
                  <td className="py-3 flex items-center gap-2"><span>{p.icon}</span><span className="capitalize font-semibold">{p.platform}</span></td>
                  <td className="text-center font-bold">{p.rating}</td>
                  <td className="text-center text-gray-600">{p.reviews}</td>
                  <td className="text-center text-gray-600">{p.connected ? '85%' : 'N/A'}</td>
                  <td className="text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.trend > 0 ? 'bg-emerald-100 text-emerald-600' : p.trend < 0 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                      {p.trend > 0 ? '↑' : p.trend < 0 ? '↓' : '→'} {Math.abs(p.trend)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
