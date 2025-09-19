import React, { useState, useRef } from 'react';
import { Play, Pause, Download, Copy, Users } from 'lucide-react';
import SpeakerIndicator from './SpeakerIndicator';

const TranslationOutput = ({ translation }) => {
  const [isPlayingOriginal, setIsPlayingOriginal] = useState(false);
  const [isPlayingTranslated, setIsPlayingTranslated] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const originalAudioRef = useRef(null);
  const translatedAudioRef = useRef(null);

  const toggleOriginalPlayback = () => {
    if (originalAudioRef.current) {
      if (isPlayingOriginal) {
        originalAudioRef.current.pause();
      } else {
        originalAudioRef.current.play();
      }
      setIsPlayingOriginal(!isPlayingOriginal);
    }
  };

  const toggleTranslatedPlayback = () => {
    if (translatedAudioRef.current) {
      if (isPlayingTranslated) {
        translatedAudioRef.current.pause();
      } else {
        translatedAudioRef.current.play();
      }
      setIsPlayingTranslated(!isPlayingTranslated);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(translation.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const downloadAudio = () => {
    const link = document.createElement('a');
    link.href = translation.translatedAudioUrl;
    link.download = `translation_${Date.now()}.wav`;
    link.click();
  };

  return (
    <div className="bg-surface rounded-xl shadow-card p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-text-primary">
          Translation Result
        </h2>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <span>{translation.sourceLanguage.toUpperCase()}</span>
          <span>→</span>
          <span>{translation.targetLanguage.toUpperCase()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Original Audio Section */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <h3 className="font-medium text-text-primary">Original Audio</h3>
            {translation.originalText && (
              <span className="text-xs text-text-secondary bg-gray-100 px-2 py-1 rounded">
                Transcribed
              </span>
            )}
          </div>
          
          {translation.originalAudioUrl && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleOriginalPlayback}
                  className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                >
                  {isPlayingOriginal ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
                <span className="text-sm text-text-secondary">Original Audio</span>
              </div>
              <audio
                ref={originalAudioRef}
                src={translation.originalAudioUrl}
                onEnded={() => setIsPlayingOriginal(false)}
                className="hidden"
              />
            </div>
          )}

          {translation.originalText && (
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-text-primary leading-relaxed">
                {translation.originalText}
              </p>
            </div>
          )}
        </div>

        {/* Translated Audio Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-text-primary">Translation</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={copyToClipboard}
                className="p-2 text-text-secondary hover:text-primary transition-colors"
                title="Copy translation"
              >
                <Copy className="h-4 w-4" />
              </button>
              <button
                onClick={downloadAudio}
                className="p-2 text-text-secondary hover:text-primary transition-colors"
                title="Download audio"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>

          {translation.translatedAudioUrl && (
            <div className="bg-accent bg-opacity-10 rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleTranslatedPlayback}
                  className="p-2 bg-accent text-white rounded-full hover:bg-teal-600 transition-colors"
                >
                  {isPlayingTranslated ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </button>
                <span className="text-sm text-accent font-medium">Translated Audio</span>
              </div>
              <audio
                ref={translatedAudioRef}
                src={translation.translatedAudioUrl}
                onEnded={() => setIsPlayingTranslated(false)}
                className="hidden"
              />
            </div>
          )}

          <div className="bg-accent bg-opacity-10 rounded-lg p-4">
            <p className="text-text-primary leading-relaxed font-medium">
              {translation.translatedText}
            </p>
          </div>

          {copied && (
            <div className="text-sm text-accent animate-fade-in">
              ✓ Copied to clipboard
            </div>
          )}
        </div>
      </div>

      {/* Speaker Labels */}
      {translation.speakerLabels && translation.speakerLabels.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center space-x-2 mb-4">
            <Users className="h-5 w-5 text-text-secondary" />
            <h3 className="font-medium text-text-primary">Detected Speakers</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {translation.speakerLabels.map((speaker, index) => (
              <SpeakerIndicator key={index} speaker={speaker} />
            ))}
          </div>
        </div>
      )}

      {/* Metadata */}
      <div className="mt-6 pt-4 border-t border-gray-100 text-xs text-text-secondary">
        <div className="flex flex-col sm:flex-row sm:justify-between space-y-2 sm:space-y-0">
          <span>Translation ID: {translation.translationId}</span>
          <span>Processed: {new Date(translation.timestamp).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default TranslationOutput;