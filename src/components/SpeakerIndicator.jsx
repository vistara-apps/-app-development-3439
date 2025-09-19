import React from 'react';
import { User } from 'lucide-react';

const SpeakerIndicator = ({ speakers }) => {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-orange-500',
    'bg-pink-500',
    'bg-indigo-500',
  ];

  return (
    <div className="space-y-md">
      <h4 className="text-sm font-medium text-text-primary">
        Detected Speakers
      </h4>
      <div className="flex flex-wrap gap-2">
        {speakers.map((speaker, index) => (
          <div
            key={speaker.id}
            className="flex items-center space-x-2 px-3 py-1 bg-gray-100 rounded-full"
          >
            <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`} />
            <User className="w-3 h-3 text-text-secondary" />
            <span className="text-sm text-text-primary">
              Speaker {speaker.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpeakerIndicator;