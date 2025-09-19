import React from 'react';
import { Check, Zap, Crown, Building } from 'lucide-react';

const PricingTiers = ({ onSelectTier }) => {
  const tiers = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      icon: <Zap className="h-6 w-6" />,
      credits: '50 translations',
      features: [
        'Basic audio translation',
        'Standard audio quality',
        'Text output only',
        'Community support'
      ],
      buttonText: 'Current Plan',
      disabled: true,
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: '/month',
      icon: <Crown className="h-6 w-6" />,
      credits: '500 translations',
      features: [
        'Real-time translation',
        'Enhanced audio quality',
        'Voice synthesis',
        'Speaker identification',
        'Priority support',
        'Download translations'
      ],
      buttonText: 'Upgrade to Pro',
      disabled: false,
      popular: true
    },
    {
      id: 'business',
      name: 'Business',
      price: '$50',
      period: '/month',
      icon: <Building className="h-6 w-6" />,
      credits: '2,000 translations',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'API access',
        'Custom voice training',
        'Advanced analytics',
        'Dedicated support',
        'Custom integrations'
      ],
      buttonText: 'Upgrade to Business',
      disabled: false,
      popular: false
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className={`
            relative bg-surface rounded-xl border-2 p-6 transition-all
            ${tier.popular 
              ? 'border-primary shadow-lg scale-105' 
              : 'border-gray-200 hover:border-gray-300'
            }
          `}
        >
          {tier.popular && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>
          )}

          <div className="text-center">
            <div className={`
              inline-flex p-3 rounded-lg mb-4
              ${tier.popular 
                ? 'bg-gradient-to-r from-accent to-primary text-white' 
                : 'bg-gray-100 text-gray-600'
              }
            `}>
              {tier.icon}
            </div>
            
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              {tier.name}
            </h3>
            
            <div className="mb-4">
              <span className="text-3xl font-bold text-text-primary">
                {tier.price}
              </span>
              <span className="text-text-secondary">
                {tier.period}
              </span>
            </div>
            
            <p className="text-accent font-medium mb-6">
              {tier.credits}
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {tier.features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-text-secondary text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => !tier.disabled && onSelectTier(tier.id)}
            disabled={tier.disabled}
            className={`
              w-full py-3 px-4 rounded-lg font-medium transition-colors
              ${tier.popular
                ? 'bg-primary text-white hover:bg-blue-600'
                : tier.disabled
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-100 text-text-primary hover:bg-gray-200'
              }
            `}
          >
            {tier.buttonText}
          </button>
        </div>
      ))}
    </div>
  );
};

export default PricingTiers;