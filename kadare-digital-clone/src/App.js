import React, { useState, useEffect } from 'react';
import AvatarDisplay from './components/AvatarDisplay';
import MessageList from './components/MessageList';
import ChatInterface from './components/ChatInterface';
import { getResponse } from './data/kadareKnowledge';
import { ttsService } from './utils/textToSpeech';

function App() {
  const [messages, setMessages] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      ttsService.cancel();
    };
  }, []);

  const handleSendMessage = (userMessage) => {
    // Add user message
    const userMsg = {
      type: 'user',
      text: userMessage,
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);

    // Simulate thinking time
    setTimeout(() => {
      // Get response from knowledge base
      const responseText = getResponse(userMessage);
      
      const kadareMsg = {
        type: 'kadare',
        text: responseText,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, kadareMsg]);
      setIsProcessing(false);

      // Speak the response
      ttsService.speak(
        responseText,
        () => setIsSpeaking(true),
        () => setIsSpeaking(false)
      );
    }, 800);
  };

  const handleStopSpeaking = () => {
    ttsService.cancel();
    setIsSpeaking(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-albanian-red">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Klon Dixhital - Ismail Kadare</h1>
              <p className="text-sm text-gray-600">Bisedoni me avatarin e shkrimtarit të madh shqiptar</p>
            </div>
            {isSpeaking && (
              <button
                onClick={handleStopSpeaking}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors flex items-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
                </svg>
                <span>Ndalo</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Avatar Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <AvatarDisplay isSpeaking={isSpeaking} />
              
              {/* Info Card */}
              <div className="mt-6 p-4 bg-gradient-to-br from-albanian-red to-red-700 text-white rounded-lg">
                <h3 className="font-bold mb-2">Rreth këtij projekti</h3>
                <p className="text-sm opacity-90">
                  Ky është një avatar dixhital i Ismail Kadaresë që përdor inteligjencën artificiale 
                  për të përgjigjur pyetjeve tuaja rreth jetës dhe veprave të tij. Përgjigjjet lexohen 
                  me zë duke përdorur teknologjinë text-to-speech.
                </p>
              </div>

              {/* Voice Controls Info */}
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                  </svg>
                  <span>Përgjigjjet lexohen automatikisht me zë</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col" style={{ height: '700px' }}>
              <MessageList messages={messages} />
              <ChatInterface onSendMessage={handleSendMessage} isProcessing={isProcessing} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 bg-albanian-black text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm">
            Në kujtim të Ismail Kadaresë (1936-2024) - Një nga shkrimtarët më të mëdhenj shqiptarë
          </p>
          <p className="text-xs mt-2 opacity-75">
            Ky projekt është krijuar për qëllime edukative dhe përkujtimore
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
