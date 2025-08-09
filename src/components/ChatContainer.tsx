import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChatMessage } from './ChatMessage';
import { MessageInput } from './MessageInput';
import { useChatStore } from '../store/chatStore';
import { Bot, Wifi, WifiOff, AlertCircle } from 'lucide-react';

export const ChatContainer = () => {
  console.log('ChatContainer rendering...');
  const { messages, isTyping, connectionStatus } = useChatStore();
  console.log('Messages:', messages, 'isTyping:', isTyping, 'status:', connectionStatus);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'connected':
        return <Wifi size={16} className="text-green-500" />;
      case 'connecting':
        return <Wifi size={16} className="text-yellow-500 animate-pulse" />;
      default:
        return <WifiOff size={16} className="text-red-500" />;
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'connected':
        return 'Connected';
      case 'connecting':
        return 'Connecting...';
      default:
        return 'Disconnected';
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)' }}>
      {/* Header */}
      <div className="flex-shrink-0 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-medium" style={{ color: '#ffffff' }}>AI Assistant</h1>
          </div>
          <div className="flex gap-2">
            <button 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg"
              style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#ffffff'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="3"/>
                <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-24">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-xl">
              <h2 className="text-4xl font-bold mb-4" style={{ color: '#ffffff' }}>
                AI Assistant
              </h2>
              <p className="text-lg mb-12" style={{ color: '#a0a0a0' }}>
                How can I help you today?
              </p>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto py-12">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 px-8"
              >
                <div className="flex gap-4 items-start">
                  {/* Avatar */}
                  <div 
                    className="flex-shrink-0 w-8 h-8 rounded-full"
                    style={{ 
                      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                      boxShadow: '0 2px 12px rgba(0,0,0,0.2)'
                    }}
                  />
                  
                  {/* Typing bubble */}
                  <div 
                    className="py-2"
                    style={{
                      color: '#ffffff'
                    }}
                  >
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full animate-bounce"
                          style={{ 
                            backgroundColor: 'rgba(255,255,255,0.8)',
                            animationDelay: `${i * 0.15}s`,
                            animationDuration: '1.2s'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex-shrink-0">
        <MessageInput />
      </div>
    </div>
  );
};