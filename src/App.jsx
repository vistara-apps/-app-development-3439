import React, { useState } from 'react';
import AppShell from './components/AppShell';
import AudioUploader from './components/AudioUploader';
import LanguageSelector from './components/LanguageSelector';
import TranslationOutput from './components/TranslationOutput';
import PricingTiers from './components/PricingTiers';
import { useTranslation } from './hooks/useTranslation';

function App() {
  const [currentView, setCurrentView] = useState('translate');
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [audioFile, setAudioFile] = useState(null);
  
  const { 
    isProcessing, 
    translationResult, 
    processAudio,
    error 
  } = useTranslation();

  const handleAudioUpload = async (file) => {
    setAudioFile(file);
    await processAudio(file, sourceLanguage, targetLanguage);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'translate':
        return (
          <div className="max-w-4xl mx-auto space-y-xl">
            <div className="text-center space-y-lg">
              <h1 className="text-5xl font-bold text-text-primary">
                Real-time Audio Translation
              </h1>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Translate spoken audio instantly with AI-powered speech recognition 
                and natural voice synthesis.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
              <LanguageSelector
                label="From"
                value={sourceLanguage}
                onChange={setSourceLanguage}
              />
              <LanguageSelector
                label="To"
                value={targetLanguage}
                onChange={setTargetLanguage}
              />
            </div>

            <AudioUploader
              onAudioUpload={handleAudioUpload}
              isProcessing={isProcessing}
              error={error}
            />

            {translationResult && (
              <TranslationOutput
                result={translationResult}
                sourceLanguage={sourceLanguage}
                targetLanguage={targetLanguage}
              />
            )}
          </div>
        );
      case 'pricing':
        return <PricingTiers />;
      default:
        return null;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderContent()}
    </AppShell>
  );
}

export default App;