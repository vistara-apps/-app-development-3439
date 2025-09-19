import React from 'react';
import { Mic, Globe, User, Crown } from 'lucide-react';

const AppShell = ({ children, user, onShowPricing }) => {
  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-accent to-primary p-2 rounded-lg">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">
                LinguaStream AI
              </span>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 text-sm text-text-secondary">
                <span className="capitalize">{user.subscriptionTier}</span>
                <span>•</span>
                <span>{user.usageCredits} credits</span>
              </div>
              <button
                onClick={onShowPricing}
                className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Crown className="h-4 w-4" />
                <span className="hidden sm:inline">Upgrade</span>
              </button>
              <div className="flex items-center space-x-2 text-text-secondary">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline text-sm">{user.email}</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-100 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="text-center text-text-secondary">
            <p>&copy; 2024 LinguaStream AI. Real-time audio translation for global communication.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;