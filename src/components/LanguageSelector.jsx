import React from 'react';
import { ChevronDown } from 'lucide-react';

const LanguageSelector = ({ label, value, onChange }) => {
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

  return (
    <div className="space-y-md">
      <label className="block text-sm font-medium text-text-primary">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-lg py-md bg-surface border border-gray-300 rounded-lg 
                   text-text-primary focus:ring-2 focus:ring-primary focus:border-primary 
                   appearance-none cursor-pointer"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 
                             w-5 h-5 text-text-secondary pointer-events-none" />
      </div>
    </div>
  );
};

export default LanguageSelector;