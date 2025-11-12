import React, { useState, useCallback } from 'react';
import AvatarDisplay from './components/AvatarDisplay';
import MessageList from './components/MessageList';
import ChatInterface from './components/ChatInterface';
import VoicePlayer from './components/VoicePlayer';
import { generateResponse } from './utils/responseGenerator';

function App() {
  const [messages, setMessages] = useState([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');

  const handleSpeakingChange = useCallback((speaking) => {
    setIsSpeaking(speaking);
  }, []);

  const handleSendMessage = useCallback((userMessage) => {
    setIsProcessing(true);
    
    // Add user message
    const userMsg = {
      sender: 'user',
      text: userMessage,
      timestamp: new Date().toLocaleTimeString('sq-AL', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);

    // Simulate thinking time
    setTimeout(() => {
      // Generate response
      const responseText = generateResponse(userMessage);
      
      const kadareMsg = {
        sender: 'kadare',
        text: responseText,
        timestamp: new Date().toLocaleTimeString('sq-AL', { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, kadareMsg]);
      setCurrentResponse(responseText);
      setIsProcessing(false);
    }, 800);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-albanian-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">IK</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Kloni Dixhital i Ismail Kadaresë</h2>
                <p className="text-xs text-gray-500">Gjenerator i Avatarëve Kujtesë</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
              <span className="text-xs text-gray-600">{isSpeaking ? 'Duke folur...' : 'Gati'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
          {/* Avatar Section */}
          <div className="bg-gradient-to-b from-gray-50 to-white py-8 border-b border-gray-200">
            <AvatarDisplay isSpeaking={isSpeaking} />
          </div>

          {/* Messages Section */}
          <div className="flex flex-col" style={{ height: 'calc(100% - 280px)' }}>
            <MessageList messages={messages} />
            <ChatInterface onSendMessage={handleSendMessage} isProcessing={isProcessing} />
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Ky është një avatar dixhital kujtesë i krijuar për të nderuar trashëgiminë letrare të Ismail Kadaresë.</p>
          <p className="mt-1 text-xs text-gray-500">Përgjigjjet bazohen në informacione publike për jetën dhe veprën e tij.</p>
        </div>
      </div>

      {/* Voice Player Component */}
      <VoicePlayer 
        text={currentResponse} 
        onSpeakingChange={handleSpeakingChange}
        autoPlay={true}
      />
    </div>
  );
}

export default App;
