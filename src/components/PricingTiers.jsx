import React from 'react';
import { Check, Star } from 'lucide-react';

const PricingTiers = () => {
  const tiers = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for trying out our service',
      features: [
        '10 minutes of translation per month',
        'Basic audio quality',
        'Standard processing time',
        'Text output only',
        'Community support',
      ],
      buttonText: 'Get Started',
      buttonVariant: 'outline',
    },
    {
      name: 'Pro',
      price: '$15',
      period: '/month',
      description: 'Ideal for regular users and professionals',
      features: [
        '500 minutes of translation per month',
        'High-quality audio processing',
        'Fast processing time',
        'Text and audio output',
        'Multi-speaker identification',
        'Priority support',
        'Download capabilities',
      ],
      buttonText: 'Start Pro Trial',
      buttonVariant: 'primary',
      popular: true,
    },
    {
      name: 'Business',
      price: '$50',
      period: '/month',
      description: 'For teams and enterprise usage',
      features: [
        'Unlimited translation minutes',
        'Premium audio quality',
        'Real-time processing',
        'Advanced voice synthesis',
        'Team collaboration features',
        'API access',
        'Custom integrations',
        '24/7 priority support',
        'Analytics dashboard',
      ],
      buttonText: 'Contact Sales',
      buttonVariant: 'primary',
    },
  ];

  return (
    <div className="space-y-xl">
      <div className="text-center space-y-lg">
        <h1 className="text-5xl font-bold text-text-primary">
          Choose Your Plan
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Select the perfect plan for your translation needs. 
          Start free and upgrade as you grow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg max-w-6xl mx-auto">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative bg-surface rounded-xl shadow-card border p-lg space-y-lg ${
              tier.popular ? 'border-primary' : 'border-gray-100'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Star className="w-3 h-3" />
                  <span>Most Popular</span>
                </div>
              </div>
            )}

            <div className="text-center space-y-md">
              <h3 className="text-2xl font-semibold text-text-primary">
                {tier.name}
              </h3>
              <div className="space-y-1">
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-text-primary">
                    {tier.price}
                  </span>
                  <span className="text-text-secondary ml-1">
                    {tier.period}
                  </span>
                </div>
                <p className="text-text-secondary text-sm">
                  {tier.description}
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-text-primary text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-md px-lg rounded-lg font-medium transition-colors ${
                tier.buttonVariant === 'primary'
                  ? 'bg-primary text-white hover:bg-blue-600'
                  : 'border border-gray-300 text-text-primary hover:bg-gray-50'
              }`}
            >
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>

      <div className="text-center space-y-md">
        <p className="text-text-secondary">
          All plans include secure processing and data privacy protection
        </p>
        <div className="flex items-center justify-center space-x-8 text-sm text-text-secondary">
          <span>✓ No setup fees</span>
          <span>✓ Cancel anytime</span>
          <span>✓ 14-day free trial</span>
        </div>
      </div>
    </div>
  );
};

export default PricingTiers;