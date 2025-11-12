import React from 'react';

const AvatarDisplay = ({ isSpeaking }) => {
  return (
    <div className="flex flex-col items-center justify-center mb-8">
      <div className={`relative ${isSpeaking ? 'animate-speak' : ''}`}>
        {/* Avatar Container */}
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-albanian-red shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200">
          {/* Placeholder Avatar - Silhouette */}
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900">
            <svg 
              className="w-32 h-32 text-gray-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
        </div>
        
        {/* Speaking Indicator */}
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
      
      {/* Name and Title */}
      <div className="mt-6 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Ismail Kadare</h1>
        <p className="text-lg text-gray-600 italic">Shkrimtar Shqiptar</p>
        <p className="text-sm text-gray-500 mt-1">1936 - 2024</p>
      </div>
      
      {/* Decorative Element */}
      <div className="mt-4 flex items-center space-x-2">
        <div className="w-12 h-0.5 bg-albanian-red"></div>
        <div className="w-2 h-2 bg-albanian-red rounded-full"></div>
        <div className="w-12 h-0.5 bg-albanian-red"></div>
      </div>
    </div>
  );
};

export default AvatarDisplay;
