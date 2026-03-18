'use client';
import { business, reviews, weeklyData, platformColors } from '@/data/reviews';

export default function Dashboard() {
  const unrespondedCount = reviews.filter(r => !r.responded).length;
  const negativeCount = reviews.filter(r => r.sentiment === 'negative').length;
  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  const responseRate = Math.round((reviews.filter(r => r.responded).length / reviews.length) * 100);

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500">{business.name} • {business.category}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-semibold">{business.plan} plan</span>
          <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">{unrespondedCount} pending</span>
        </div>
      </div>

      {negativeCount > 0 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
          <p className="text-red-800 font-semibold text-sm">{negativeCount} negative reviews need attention</p>
          <p className="text-red-600 text-xs mt-1">AI has generated response drafts for flagged reviews. Review and approve them now.</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Overall Rating', value: business.overallRating.toFixed(1), icon: '⭐', color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Total Reviews', value: business.totalReviews.toString(), icon: '💬', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Response Rate', value: `${responseRate}%`, icon: '✅', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Avg This Week', value: avgRating, icon: '📊', color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(stat => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 border border-gray-100`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xl">{stat.icon}</span>
              <span className="text-xs text-gray-400">7 days</span>
            </div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Reviews This Week</h3>
          <div className="flex items-end justify-between gap-3 h-32">
            {weeklyData.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-gray-400 font-semibold">{d.reviews}</span>
                <div className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg" style={{ height: `${(d.reviews / 8) * 100}%` }} />
                <span className="text-[10px] text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Average Rating Trend</h3>
          <div className="flex items-end justify-between gap-3 h-32">
            {weeklyData.map(d => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] text-gray-400 font-semibold">{d.rating}</span>
                <div className="w-full bg-gradient-to-t from-yellow-400 to-amber-300 rounded-t-lg" style={{ height: `${(d.rating / 5) * 100}%` }} />
                <span className="text-[10px] text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
        <h3 className="font-bold text-gray-800 mb-4">Platform Performance</h3>
        <div className="space-y-3">
          {business.platforms.map(p => (
            <div key={p.platform} className="flex items-center gap-4">
              <span className="text-xl w-8">{p.icon}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-700 capitalize">{p.platform}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-800">{p.rating}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${p.trend > 0 ? 'bg-emerald-100 text-emerald-600' : p.trend < 0 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'}`}>
                      {p.trend > 0 ? '↑' : p.trend < 0 ? '↓' : '→'} {Math.abs(p.trend)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${platformColors[p.platform]}`} style={{ width: `${(p.rating / 5) * 100}%` }} />
                  </div>
                  <span className="text-xs text-gray-400">{p.reviews}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${p.connected ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'}`}>
                    {p.connected ? 'Connected' : 'Connect'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4">Recent Reviews</h3>
        <div className="space-y-3">
          {reviews.slice(0, 4).map(r => (
            <div key={r.id} className={`p-3 rounded-xl border ${r.flagged ? 'border-red-200 bg-red-50/50' : 'border-gray-100'}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span>{r.avatar}</span>
                  <span className="text-sm font-semibold text-gray-700">{r.author}</span>
                  <span className="text-xs text-gray-400">{r.platform}</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-500 text-xs">
                  {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                </div>
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{r.text}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-gray-400">{r.date}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${r.responded ? 'bg-emerald-100 text-emerald-600' : 'bg-yellow-100 text-yellow-600'}`}>
                  {r.responded ? 'Responded' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
