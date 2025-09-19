import React, { useState } from 'react';
import { Play, Pause, Download, Copy, Volume2 } from 'lucide-react';
import SpeakerIndicator from './SpeakerIndicator';

const TranslationOutput = ({ result, sourceLanguage, targetLanguage }) => {
  const [activeTab, setActiveTab] = useState('text');
  const [isPlaying, setIsPlaying] = useState(false);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(result.translatedText);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleDownload = () => {
    if (result.translatedAudioUrl) {
      const link = document.createElement('a');
      link.href = result.translatedAudioUrl;
      link.download = 'translated-audio.wav';
      link.click();
    }
  };

  const togglePlayback = () => {
    // Audio playback logic would be implemented here
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="bg-surface rounded-xl shadow-card border border-gray-100 overflow-hidden">
      <div className="border-b border-gray-100">
        <div className="flex">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 px-lg py-md text-center transition-colors ${
              activeTab === 'text'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Text Translation
          </button>
          <button
            onClick={() => setActiveTab('audio')}
            className={`flex-1 px-lg py-md text-center transition-colors ${
              activeTab === 'audio'
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Audio Translation
          </button>
        </div>
      </div>

      <div className="p-lg">
        {activeTab === 'text' && (
          <div className="space-y-lg">
            <div className="space-y-md">
              <h3 className="text-lg font-semibold text-text-primary">
                Original Text
              </h3>
              <div className="bg-gray-50 rounded-lg p-md">
                <p className="text-text-primary whitespace-pre-wrap">
                  {result.originalText}
                </p>
                {result.speakerLabels && (
                  <div className="mt-md">
                    <SpeakerIndicator speakers={result.speakerLabels} />
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-md">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-text-primary">
                  Translated Text
                </h3>
                <button
                  onClick={handleCopyText}
                  className="flex items-center space-x-2 px-3 py-1 text-text-secondary 
                           hover:text-text-primary transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span className="text-sm">Copy</span>
                </button>
              </div>
              <div className="bg-accent/10 rounded-lg p-md border border-accent/20">
                <p className="text-text-primary whitespace-pre-wrap">
                  {result.translatedText}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="space-y-lg">
            <div className="text-center">
              <div className="bg-gray-50 rounded-lg p-lg space-y-md">
                <Volume2 className="w-16 h-16 text-accent mx-auto" />
                <h3 className="text-lg font-semibold text-text-primary">
                  Translated Audio
                </h3>
                <p className="text-text-secondary">
                  Natural voice synthesis with original speaker characteristics
                </p>
                
                <div className="flex items-center justify-center space-x-4">
                  <button
                    onClick={togglePlayback}
                    className="flex items-center space-x-2 px-lg py-md bg-primary 
                             text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  
                  <button
                    onClick={handleDownload}
                    className="flex items-center space-x-2 px-lg py-md border 
                             border-gray-300 text-text-primary rounded-lg 
                             hover:bg-gray-50 transition-colors"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TranslationOutput;