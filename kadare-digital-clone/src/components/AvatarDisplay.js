import React from 'react';

const AvatarDisplay = ({ isSpeaking }) => {
  return (
    <div className="flex flex-col items-center justify-center mb-8">
      <div className={`relative ${isSpeaking ? 'animate-speaking' : ''}`}>
        {/* Avatar Circle with gradient border */}
        <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-albanian-red shadow-2xl">
          {/* Placeholder for Kadare's image - using a gradient with initials */}
          <div className="w-full h-full bg-gradient-to-br from-gray-700 via-gray-800 to-albanian-black flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl font-bold text-white mb-2">IK</div>
              <div className="text-sm text-gray-300">Ismail Kadare</div>
            </div>
          </div>
        </div>
        
        {/* Speaking indicator */}
        {isSpeaking && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-albanian-red rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-albanian-red rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-albanian-red rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
      </div>
      
      {/* Name and title */}
      <div className="mt-6 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Ismail Kadare</h1>
        <p className="text-lg text-gray-600 italic">Shkrimtar Shqiptar (1936-2024)</p>
        <p className="text-sm text-gray-500 mt-2">Fitues i Man Booker International Prize</p>
      </div>
      
      {/* Status indicator */}
      <div className="mt-4 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
        <span className="text-sm text-gray-600">
          {isSpeaking ? 'Duke folur...' : 'Gati për të përgjigjur'}
        </span>
      </div>
    </div>
  );
};

export default AvatarDisplay;
