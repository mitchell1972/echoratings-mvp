'use client';
import { useState } from 'react';
import { automationRules } from '@/data/reviews';

export default function AutomationPage() {
  const [rules, setRules] = useState(automationRules);

  const toggleRule = (id: string) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Automation</h1>
          <p className="text-sm text-gray-500">Set up rules to automate review responses and workflows</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ New Rule</button>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
          <p className="text-2xl font-bold text-emerald-600">{rules.filter(r => r.active).length}</p>
          <p className="text-xs text-gray-600">Active Rules</p>
        </div>
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <p className="text-2xl font-bold text-blue-600">{rules.reduce((s, r) => s + r.responses, 0)}</p>
          <p className="text-xs text-gray-600">Total Automated Actions</p>
        </div>
        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
          <p className="text-2xl font-bold text-purple-600">4.2 hrs</p>
          <p className="text-xs text-gray-600">Time Saved This Month</p>
        </div>
      </div>

      <div className="space-y-3">
        {rules.map(rule => (
          <div key={rule.id} className={`bg-white rounded-2xl p-5 border shadow-sm ${rule.active ? 'border-emerald-200' : 'border-gray-100'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${rule.active ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                <div>
                  <h3 className="font-semibold text-gray-800">{rule.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{rule.responses} actions performed</p>
                </div>
              </div>
              <button onClick={() => toggleRule(rule.id)}
                className={`relative w-12 h-6 rounded-full transition-colors ${rule.active ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${rule.active ? 'translate-x-6' : 'translate-x-0.5'}`} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold mb-1">TRIGGER</p>
                <p className="text-xs text-gray-700">{rule.trigger}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] text-gray-400 font-semibold mb-1">ACTION</p>
                <p className="text-xs text-gray-700">{rule.action}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
