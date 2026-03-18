'use client';
import { useState } from 'react';

const steps = [
  { id: 1, title: 'Business Profile', desc: 'Set up your business information', icon: '🏢', completed: true },
  { id: 2, title: 'Connect Platforms', desc: 'Link your review platforms', icon: '🔗', completed: true },
  { id: 3, title: 'AI Configuration', desc: 'Set tone and response templates', icon: '🤖', completed: false },
  { id: 4, title: 'Automation Rules', desc: 'Configure auto-response rules', icon: '⚡', completed: false },
  { id: 5, title: 'Subscription', desc: 'Choose your plan and payment', icon: '💳', completed: false },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(3);
  const [tone, setTone] = useState('professional');

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Welcome to EchoRatings</h1>
        <p className="text-sm text-gray-500">Complete setup to start managing your reviews with AI</p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">Setup Progress</h3>
          <span className="text-sm text-emerald-600 font-bold">{Math.round((steps.filter(s => s.completed).length / steps.length) * 100)}%</span>
        </div>
        <div className="bg-gray-100 rounded-full h-2 mb-4">
          <div className="bg-emerald-500 h-2 rounded-full transition-all" style={{ width: `${(steps.filter(s => s.completed).length / steps.length) * 100}%` }} />
        </div>
        <div className="space-y-2">
          {steps.map(step => (
            <button key={step.id} onClick={() => setCurrentStep(step.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${currentStep === step.id ? 'bg-emerald-50 border-2 border-emerald-200' : 'hover:bg-gray-50 border-2 border-transparent'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step.completed ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                {step.completed ? '✓' : step.icon}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${step.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{step.title}</p>
                <p className="text-xs text-gray-500">{step.desc}</p>
              </div>
              {currentStep === step.id && <span className="text-emerald-500 text-sm">→</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Current Step Content */}
      {currentStep === 3 && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 text-lg mb-2">AI Response Configuration</h3>
          <p className="text-sm text-gray-500 mb-6">Customize how EchoRatings generates responses to your reviews</p>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Response Tone</label>
              <div className="grid grid-cols-3 gap-2">
                {['professional', 'friendly', 'empathetic'].map(t => (
                  <button key={t} onClick={() => setTone(t)}
                    className={`p-3 rounded-xl text-sm text-center capitalize transition-all ${tone === t ? 'bg-emerald-600 text-white' : 'bg-gray-50 text-gray-600 border border-gray-200'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Business Name in Responses</label>
              <input type="text" defaultValue="Sunrise Dental Care" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Contact Info for Escalations</label>
              <input type="text" defaultValue="(555) 123-4567" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-2">Custom Instructions for AI</label>
              <textarea rows={3} defaultValue="Always thank the reviewer. For negative reviews, apologize and offer to make it right. Never be defensive."
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm" />
            </div>
            <button className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold w-full">Save & Continue</button>
          </div>
        </div>
      )}
    </div>
  );
}
