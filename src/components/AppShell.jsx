import React from 'react';
import { Mic, Globe, Settings, User } from 'lucide-react';

const AppShell = ({ children, currentView, onViewChange }) => {
  const navItems = [
    { id: 'translate', label: 'Translate', icon: Mic },
    { id: 'pricing', label: 'Pricing', icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-card border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-text-primary">
                  LinguaStream AI
                </span>
              </div>
            </div>

            <nav className="hidden md:flex space-x-8">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => onViewChange(id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    currentView === id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-text-secondary hover:text-text-primary rounded-md">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 text-text-secondary hover:text-text-primary rounded-md">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-xl">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-gray-100 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="text-center text-text-secondary">
            <p>&copy; 2024 LinguaStream AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AppShell;