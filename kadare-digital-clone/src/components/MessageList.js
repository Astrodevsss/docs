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
          <p className="text-lg mb-2">Mirë se vini në bisedën me Ismail Kadaren!</p>
          <p className="text-sm">Bëni një pyetje për të filluar...</p>
          <div className="mt-6 text-left max-w-md mx-auto bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold mb-2">Shembuj pyetjesh:</p>
            <ul className="text-sm space-y-1 text-gray-600">
              <li>• Ku u linde?</li>
              <li>• Cilat janë veprat tuaja më të njohura?</li>
              <li>• Çfarë çmimesh keni fituar?</li>
              <li>• Për çfarë shkruani?</li>
              <li>• Si ishte jeta në Gjirokastër?</li>
            </ul>
          </div>
        </div>
      ) : (
        messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                message.sender === 'user'
                  ? 'bg-albanian-red text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none shadow-md'
              }`}
            >
              {message.sender === 'kadare' && (
                <div className="flex items-center mb-1">
                  <span className="text-xs font-semibold text-albanian-red">Ismail Kadare</span>
                </div>
              )}
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {message.timestamp}
              </span>
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
