import { motion } from 'framer-motion';
import { User, Bot, Clock, AlertCircle, Download, Paperclip } from 'lucide-react';
import type { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
  const isUser = message.sender === 'user';
  
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return '🖼️';
    if (type.startsWith('video/')) return '🎥';
    if (type.startsWith('audio/')) return '🎵';
    if (type.includes('pdf')) return '📄';
    return '📎';
  };

  const downloadAttachment = (attachment: any) => {
    if (attachment.url) {
      const a = document.createElement('a');
      a.href = attachment.url;
      a.download = attachment.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8 px-8"
    >
      <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-4 items-start`}>
        {/* Avatar */}
        <div 
          className="flex-shrink-0 w-8 h-8 rounded-full"
          style={{ 
            background: isUser 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
              : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.2)'
          }}
        />

        {/* Message Content */}
        <div className={`max-w-[70%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
          {/* Message Bubble */}
          <div 
            className="py-2"
            style={{
              color: '#ffffff'
            }}
          >
            {/* Message text with inline attachments */}
            {message.content && (
              <p className="text-base leading-7 whitespace-pre-wrap font-normal">
                {message.content}
                {/* Inline tiny attachment previews */}
                {message.attachments.length > 0 && (
                  <span className="inline-flex items-center gap-1 ml-2">
                    {message.attachments.map((attachment) => (
                      <span key={attachment.id} className="inline-flex items-center">
                        {attachment.type.startsWith('image/') && attachment.preview ? (
                          <img
                            src={attachment.preview}
                            alt={attachment.name}
                            className="inline w-3 h-3 object-cover rounded-sm mx-0.5"
                            title={`${attachment.name} (${(attachment.size / 1024).toFixed(1)} KB)`}
                          />
                        ) : (
                          <Paperclip 
                            size={12}
                            className="mx-0.5"
                            style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                            title={`${attachment.name} (${(attachment.size / 1024).toFixed(1)} KB)`}
                          />
                        )}
                      </span>
                    ))}
                  </span>
                )}
              </p>
            )}
            
            {/* If only attachments without text */}
            {!message.content && message.attachments.length > 0 && (
              <div className="flex flex-wrap items-center gap-1">
                {message.attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center gap-1">
                    {attachment.type.startsWith('image/') && attachment.preview ? (
                      <img
                        src={attachment.preview}
                        alt={attachment.name}
                        className="w-4 h-4 object-cover rounded"
                        title={`${attachment.name} (${(attachment.size / 1024).toFixed(1)} KB)`}
                      />
                    ) : (
                      <span 
                        className="flex items-center text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                        title={`${attachment.name} (${(attachment.size / 1024).toFixed(1)} KB)`}
                      >
                        <Paperclip size={12} style={{ color: 'rgba(255, 255, 255, 0.8)' }} />
                        <span className="ml-1 text-xs truncate max-w-16">{attachment.name}</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Timestamp */}
          <div className={`mt-1 text-xs ${isUser ? 'text-right' : 'text-left'}`}>
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>{formatTime(message.timestamp)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};