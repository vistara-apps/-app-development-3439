import React from 'react';
import { Zap, Crown } from 'lucide-react';

const UsageTracker = ({ user }) => {
  const getUsagePercentage = () => {
    const maxCredits = user.subscriptionTier === 'free' ? 50 : 
                      user.subscriptionTier === 'pro' ? 500 : 2000;
    return (user.usageCredits / maxCredits) * 100;
  };

  const getUsageColor = () => {
    const percentage = getUsagePercentage();
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTierIcon = () => {
    if (user.subscriptionTier === 'free') return <Zap className="h-4 w-4" />;
    return <Crown className="h-4 w-4" />;
  };

  const getTierLabel = () => {
    return user.subscriptionTier.charAt(0).toUpperCase() + user.subscriptionTier.slice(1);
  };

  return (
    <div className="bg-surface rounded-xl shadow-card p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${
            user.subscriptionTier === 'free' ? 'bg-gray-100 text-gray-600' : 'bg-gradient-to-r from-accent to-primary text-white'
          }`}>
            {getTierIcon()}
          </div>
          <div>
            <h3 className="font-medium text-text-primary">{getTierLabel()} Plan</h3>
            <p className="text-sm text-text-secondary">Translation credits remaining</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-text-primary">
              {user.usageCredits}
            </div>
            <div className="text-sm text-text-secondary">credits left</div>
          </div>
          
          <div className="w-24 sm:w-32">
            <div className="bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${getUsageColor()}`}
                style={{ width: `${getUsagePercentage()}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {user.usageCredits <= 10 && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ You're running low on credits. Consider upgrading your plan for unlimited translations.
          </p>
        </div>
      )}
    </div>
  );
};

export default UsageTracker;