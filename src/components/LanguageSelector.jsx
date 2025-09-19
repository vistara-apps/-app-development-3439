import React from 'react';
import { ArrowRightLeft } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
];

const LanguageSelector = ({ 
  sourceLanguage, 
  targetLanguage, 
  onSourceChange, 
  onTargetChange 
}) => {
  const swapLanguages = () => {
    const temp = sourceLanguage;
    onSourceChange(targetLanguage);
    onTargetChange(temp);
  };

  return (
    <div className="bg-surface rounded-xl shadow-card p-6">
      <h2 className="text-lg sm:text-xl font-semibold text-text-primary mb-4">
        Select Languages
      </h2>
      
      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
        {/* Source Language */}
        <div className="flex-1 w-full sm:w-auto">
          <label className="block text-sm font-medium text-text-secondary mb-2">
            From
          </label>
          <select
            value={sourceLanguage}
            onChange={(e) => onSourceChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex items-center justify-center mt-6 sm:mt-6">
          <button
            onClick={swapLanguages}
            className="p-2 text-text-secondary hover:text-primary transition-colors"
            title="Swap languages"
          >
            <ArrowRightLeft className="h-5 w-5" />
          </button>
        </div>

        {/* Target Language */}
        <div className="flex-1 w-full sm:w-auto">
          <label className="block text-sm font-medium text-text-secondary mb-2">
            To
          </label>
          <select
            value={targetLanguage}
            onChange={(e) => onTargetChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;