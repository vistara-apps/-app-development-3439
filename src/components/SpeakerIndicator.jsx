import React from 'react';
import { User } from 'lucide-react';

const SpeakerIndicator = ({ speaker }) => {
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-green-100 text-green-800',
    'bg-purple-100 text-purple-800',
    'bg-yellow-100 text-yellow-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800',
  ];

  const colorClass = colors[speaker.id % colors.length];

  return (
    <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${colorClass}`}>
      <User className="h-4 w-4" />
      <span className="text-sm font-medium">
        {speaker.label}
      </span>
      <span className="text-xs opacity-75">
        ({speaker.confidence}% confidence)
      </span>
    </div>
  );
};

export default SpeakerIndicator;