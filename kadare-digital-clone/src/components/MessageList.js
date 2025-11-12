import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
      {messages.length === 0 ? (
        <div className="text-center text-gray-500 mt-8">
          <p className="text-lg mb-4">Mirë se vini në bisedën me Ismail Kadaren!</p>
          <p className="text-sm">Bëni një pyetje për të filluar...</p>
          <div className="mt-6 text-left max-w-md mx-auto bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold mb-2">Shembuj pyetjesh:</p>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Ku lindët?</li>
              <li>• Cilat janë veprat tuaja më të famshme?</li>
              <li>• Çfarë çmimesh keni marrë?</li>
              <li>• Si ishte jeta nën diktaturë?</li>
              <li>• Pse shkruani për historinë shqiptare?</li>
            </ul>
          </div>
        </div>
      ) : (
        messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-4 py-3 ${
                message.type === 'user'
                  ? 'bg-albanian-red text-white'
                  : 'bg-white border-2 border-gray-200 text-gray-800'
              }`}
            >
              <div className="flex items-start space-x-2">
                {message.type === 'kadare' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-albanian-black flex items-center justify-center text-white text-xs font-bold">
                    IK
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                  <p className="text-xs mt-2 opacity-70">
                    {new Date(message.timestamp).toLocaleTimeString('sq-AL', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
