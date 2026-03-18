'use client';

export default function SettingsPage() {
  const plans = [
    { name: 'Starter', price: '$29', period: '/mo', features: ['1 platform', '50 reviews/mo', 'Basic AI responses', 'Email support'], current: false },
    { name: 'Growth', price: '$79', period: '/mo', features: ['3 platforms', 'Unlimited reviews', 'Advanced AI', 'Automation rules', 'Analytics', 'Priority support'], current: true },
    { name: 'Enterprise', price: '$199', period: '/mo', features: ['Unlimited platforms', 'Unlimited reviews', 'Custom AI training', 'API access', 'White-label', 'Dedicated manager'], current: false },
  ];

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Settings</h1>
      <p className="text-sm text-gray-500 mb-6">Manage your account, subscription, and integrations</p>

      <div className="space-y-6">
        {/* Business Settings */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Business Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div><label className="text-xs text-gray-500 block mb-1">Business Name</label>
              <input defaultValue="Sunrise Dental Care" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" /></div>
            <div><label className="text-xs text-gray-500 block mb-1">Category</label>
              <input defaultValue="Healthcare / Dental" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" /></div>
            <div><label className="text-xs text-gray-500 block mb-1">Email</label>
              <input defaultValue="admin@sunrisedental.com" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" /></div>
            <div><label className="text-xs text-gray-500 block mb-1">Phone</label>
              <input defaultValue="(555) 123-4567" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" /></div>
          </div>
          <button className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">Save Changes</button>
        </div>

        {/* Subscription Plans */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Subscription Plan</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {plans.map(plan => (
              <div key={plan.name} className={`rounded-xl p-4 border-2 ${plan.current ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200'}`}>
                <h4 className="font-bold text-gray-800">{plan.name}</h4>
                <p className="text-2xl font-bold text-gray-800 mt-1">{plan.price}<span className="text-sm text-gray-400">{plan.period}</span></p>
                <ul className="mt-3 space-y-1">
                  {plan.features.map(f => (
                    <li key={f} className="text-xs text-gray-600 flex items-center gap-1"><span className="text-emerald-500">✓</span>{f}</li>
                  ))}
                </ul>
                <button className={`w-full mt-3 py-2 rounded-lg text-xs font-semibold ${plan.current ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
                  {plan.current ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Integrations */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Connected Integrations</h3>
          <div className="space-y-2">
            {[
              { name: 'Google Business Profile', icon: '🔵', connected: true },
              { name: 'Yelp Business', icon: '🔴', connected: true },
              { name: 'Facebook Pages', icon: '🟦', connected: true },
              { name: 'TripAdvisor', icon: '🟢', connected: false },
              { name: 'Trustpilot', icon: '⭐', connected: false },
              { name: 'Stripe (Billing)', icon: '💳', connected: true },
            ].map(int => (
              <div key={int.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{int.icon}</span>
                  <span className="text-sm font-semibold text-gray-700">{int.name}</span>
                </div>
                <button className={`text-xs px-3 py-1 rounded-full font-semibold ${int.connected ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}>
                  {int.connected ? 'Connected' : 'Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
