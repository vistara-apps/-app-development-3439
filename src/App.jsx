import React, { useState } from 'react';
import AppShell from './components/AppShell';
import AudioUploader from './components/AudioUploader';
import TranslationOutput from './components/TranslationOutput';
import LanguageSelector from './components/LanguageSelector';
import PricingTiers from './components/PricingTiers';
import UsageTracker from './components/UsageTracker';
import { translateAudio } from './services/translationService';

const mockUser = {
  userId: '1',
  email: 'demo@linguastream.ai',
  subscriptionTier: 'free',
  usageCredits: 50
};

function App() {
  const [user, setUser] = useState(mockUser);
  const [currentTranslation, setCurrentTranslation] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [showPricing, setShowPricing] = useState(false);

  const handleAudioTranslation = async (audioBlob) => {
    if (user.usageCredits <= 0) {
      alert('You have reached your usage limit. Please upgrade your plan.');
      setShowPricing(true);
      return;
    }

    setIsTranslating(true);
    try {
      const translation = await translateAudio({
        audioBlob,
        sourceLanguage,
        targetLanguage,
        userId: user.userId
      });
      
      setCurrentTranslation(translation);
      setUser(prev => ({ ...prev, usageCredits: prev.usageCredits - 1 }));
    } catch (error) {
      console.error('Translation failed:', error);
      alert('Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSubscriptionUpgrade = (tier) => {
    const credits = tier === 'pro' ? 500 : tier === 'business' ? 2000 : 50;
    setUser(prev => ({ 
      ...prev, 
      subscriptionTier: tier,
      usageCredits: credits
    }));
    setShowPricing(false);
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppShell 
        user={user} 
        onShowPricing={() => setShowPricing(true)}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
              Real-time Audio Translation
            </h1>
            <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto">
              AI-powered tool that translates audio in real-time with speaker identification 
              and enhanced audio quality for seamless global communication.
            </p>
          </div>

          {/* Usage Tracker */}
          <div className="mb-6 sm:mb-8">
            <UsageTracker user={user} />
          </div>

          {/* Language Selection */}
          <div className="mb-6 sm:mb-8">
            <LanguageSelector
              sourceLanguage={sourceLanguage}
              targetLanguage={targetLanguage}
              onSourceChange={setSourceLanguage}
              onTargetChange={setTargetLanguage}
            />
          </div>

          {/* Audio Upload */}
          <div className="mb-8 sm:mb-12">
            <AudioUploader
              onAudioTranslation={handleAudioTranslation}
              isTranslating={isTranslating}
              disabled={user.usageCredits <= 0}
            />
          </div>

          {/* Translation Output */}
          {currentTranslation && (
            <div className="mb-8 sm:mb-12 animate-slide-up">
              <TranslationOutput translation={currentTranslation} />
            </div>
          )}

          {/* Pricing Modal */}
          {showPricing && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-surface rounded-xl shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-text-primary">Choose Your Plan</h2>
                    <button
                      onClick={() => setShowPricing(false)}
                      className="text-text-secondary hover:text-text-primary"
                    >
                      ✕
                    </button>
                  </div>
                  <PricingTiers onSelectTier={handleSubscriptionUpgrade} />
                </div>
              </div>
            </div>
          )}
        </div>
      </AppShell>
    </div>
  );
}

export default App;