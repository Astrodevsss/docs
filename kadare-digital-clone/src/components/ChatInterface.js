import React, { useState } from 'react';

const ChatInterface = ({ onSendMessage, isProcessing }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="border-t-2 border-gray-200 bg-white px-4 py-4">
      <form onSubmit={handleSubmit} className="flex space-x-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Shkruani pyetjen tuaj këtu..."
          disabled={isProcessing}
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-albanian-red transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={!input.trim() || isProcessing}
          className="px-6 py-3 bg-albanian-red text-white font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isProcessing ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Duke procesuar...</span>
            </>
          ) : (
            <>
              <span>Dërgo</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </>
          )}
        </button>
      </form>
      
      {/* Quick questions */}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={() => !isProcessing && onSendMessage('Ku lindët?')}
          disabled={isProcessing}
          className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors disabled:opacity-50"
        >
          Ku lindët?
        </button>
        <button
          onClick={() => !isProcessing && onSendMessage('Cilat janë veprat tuaja?')}
          disabled={isProcessing}
          className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors disabled:opacity-50"
        >
          Veprat tuaja
        </button>
        <button
          onClick={() => !isProcessing && onSendMessage('Çfarë çmimesh keni marrë?')}
          disabled={isProcessing}
          className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors disabled:opacity-50"
        >
          Çmimet
        </button>
        <button
          onClick={() => !isProcessing && onSendMessage('Si ishte jeta nën diktaturë?')}
          disabled={isProcessing}
          className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors disabled:opacity-50"
        >
          Jeta nën diktaturë
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
