import { Check, Sparkles, X, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Pricing() {
  const [selected, setSelected] = useState(1);

  const plans = [
    {
      name: "Basic",
      price: "Free",
      badge: "START",
      badgeColor: "from-blue-500 to-blue-600",
      features: [
        { title: "Personal Insights", included: false },
        { title: "Limited AI Agents", included: true },
        { title: "Weekly Summaries", included: false },
        { title: "Unlimited AI Tools Credit", included: false },
        { title: "Bonus Features", included: false },
        { title: "Early Access", included: false }
      ],
      buttonText: "Get Started",
      buttonColor: "from-blue-500 to-blue-600"
    },
    {
      name: "Premium",
      price: "₹49",
      period: "/month",
      badge: "PREMIUM",
      badgeColor: "from-blue-600 to-blue-700",
      features: [
        { title: "Personal Insights", included: true },
        { title: "Limited AI Agents", included: true },
        { title: "Weekly Summaries", included: false },
        { title: "Unlimited AI Tools Credit", included: false },
        { title: "Bonus Features", included: false },
        { title: "Early Access", included: false }
      ],
      buttonText: "Upgrade Now",
      buttonColor: "from-blue-600 to-blue-700",
      highlighted: false
    },
    {
      name: "Premium Plus",
      price: "₹99",
      period: "/month",
      badge: "BEST VALUE",
      badgeColor: "from-blue-500 to-blue-600",
      features: [
        { title: "Personal Insights", included: true },
        { title: "Unlimited AI Agents", included: true },
        { title: "Weekly Summaries", included: true },
        { title: "Unlimited AI Tools Credit", included: true },
        { title: "Bonus Features Access", included: true },
        { title: "Early Access to New Features", included: true }
      ],
      buttonText: "Upgrade Now",
      buttonColor: "from-blue-500 to-blue-600",
      highlighted: true
    }
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center p-4 py-12">
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-blue-950 to-black"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      
      <div className="w-full max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-3">
            Choose Your Plan
          </h1>
          <p className="text-gray-300 text-lg">Select the perfect plan for your needs</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              onClick={() => setSelected(idx)}
              className={`relative cursor-pointer transition-all duration-300 ${
                plan.highlighted ? 'md:scale-110 md:-mt-8' : ''
              }`}
            >
              {/* Glow effect */}
              {plan.highlighted && (
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              )}

              {/* Card */}
              <div
                className={`relative rounded-3xl p-8 border backdrop-blur-xl transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-blue-950/80 to-black/80 border-blue-600/50 shadow-2xl shadow-blue-600/20'
                    : 'bg-gradient-to-br from-blue-950/50 to-black/50 border-blue-800/40 hover:border-blue-700/50 hover:bg-blue-950/60'
                } ${selected === idx ? 'ring-2 ring-blue-500/50' : ''}`}
                style={{
                  boxShadow: plan.highlighted 
                    ? '0 20px 60px rgba(37, 99, 235, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
                    : 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                }}
              >
                {/* Badge */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div
                    className={`bg-gradient-to-r ${plan.badgeColor} text-white px-5 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg backdrop-blur-sm`}
                    style={{
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    {plan.highlighted && <Zap size={14} className="animate-pulse" />}
                    <Sparkles size={14} />
                    {plan.badge}
                  </div>
                </div>

                {/* Header */}
                <div className="text-center mt-4 mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>

                  {/* Price */}
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-white">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-400 text-sm">{plan.period}</span>
                    )}
                  </div>
                  {plan.price !== "Free" && (
                    <p className="text-gray-500 text-xs mt-2">Billed monthly</p>
                  )}
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex gap-3 items-center">
                      <div
                        className={`flex-shrink-0 w-5 h-5 rounded-lg flex items-center justify-center shadow-lg transition-all duration-300 ${
                          feature.included
                            ? `bg-gradient-to-br ${plan.buttonColor}`
                            : 'bg-gray-800/80 border border-gray-700/50'
                        }`}
                        style={feature.included ? {
                          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 8px rgba(0, 0, 0, 0.4)'
                        } : {}}
                      >
                        {feature.included ? (
                          <Check size={14} className="text-white" />
                        ) : (
                          <X size={14} className="text-gray-600" />
                        )}
                      </div>
                      <span
                        className={`text-sm font-medium ${
                          feature.included
                            ? 'text-white'
                            : 'text-gray-500 line-through'
                        }`}
                      >
                        {feature.title}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full bg-gradient-to-r ${plan.buttonColor} text-white font-bold py-3.5 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl relative overflow-hidden group`}
                  style={{
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <span className="relative z-10">{plan.buttonText}</span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </button>

                {/* Footer Text */}
                {plan.highlighted && (
                  <p className="text-gray-400 text-xs text-center mt-4">
                    Most popular choice • Cancel anytime
                  </p>
                )}
                {plan.price === "Free" && (
                  <p className="text-gray-500 text-xs text-center mt-4">
                    No credit card required
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-12 text-center backdrop-blur-sm bg-blue-950/30 border border-blue-800/30 rounded-2xl p-6">
          <p className="text-gray-300 text-sm">
            All plans include access to our core features. Upgrade anytime to unlock more power.
          </p>
        </div>
      </div>
    </div>
  );
}