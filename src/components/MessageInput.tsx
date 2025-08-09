import { useState, useRef, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Send, Paperclip, X, Image, FileText, Music, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Attachment } from '../types/chat';
import { useChatStore } from '../store/chatStore';

export const MessageInput = () => {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, isTyping, config } = useChatStore();

  const createAttachment = (file: File): Attachment => {
    const attachment: Attachment = {
      id: crypto.randomUUID(),
      name: file.name,
      type: file.type,
      size: file.size,
      file,
    };

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAttachments(prev => 
          prev.map(att => 
            att.id === attachment.id 
              ? { ...att, preview: e.target?.result as string }
              : att
          )
        );
      };
      reader.readAsDataURL(file);
    }

    return attachment;
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newAttachments = acceptedFiles
      .filter(file => {
        if (file.size > (config.maxFileSize || 10 * 1024 * 1024)) {
          alert(`File ${file.name} is too large. Maximum size is ${(config.maxFileSize || 10 * 1024 * 1024) / 1024 / 1024}MB`);
          return false;
        }
        return true;
      })
      .map(createAttachment);
    
    setAttachments(prev => [...prev, ...newAttachments]);
  }, [config.maxFileSize]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: config.allowedFileTypes?.reduce((acc, type) => {
      acc[type] = [];
      return acc;
    }, {} as Record<string, string[]>) || {
      'image/*': [],
      'application/pdf': [],
      'text/*': [],
      'audio/*': [],
      'video/*': [],
    },
    multiple: true,
    noClick: true,
  });

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if ((!message.trim() && attachments.length === 0) || isTyping) {
      return;
    }

    await sendMessage(message.trim(), attachments);
    setMessage('');
    setAttachments([]);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  const getAttachmentIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image size={16} />;
    if (type.startsWith('video/')) return <Video size={16} />;
    if (type.startsWith('audio/')) return <Music size={16} />;
    return <FileText size={16} />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };


  return (
    <div className="relative">
      <input {...getInputProps()} />
      
      {/* Attachment preview cards */}
      <AnimatePresence>
        {attachments.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 py-4"
          >
            <div className="flex flex-wrap gap-4">
              {attachments.map((attachment) => (
                <motion.div
                  key={attachment.id}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative w-32 h-32 rounded-2xl overflow-hidden"
                  style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(20px)' }}
                >
                  {/* Close button */}
                  <button
                    onClick={() => removeAttachment(attachment.id)}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors z-10"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                  >
                    <X size={12} style={{ color: '#ffffff' }} />
                  </button>
                  
                  {/* Edit button */}
                  <button className="absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ color: '#ffffff' }}>
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                  
                  {/* Content */}
                  <div className="flex flex-col items-center justify-center h-full p-3">
                    {attachment.preview ? (
                      <img 
                        src={attachment.preview} 
                        alt={attachment.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <>
                        <Paperclip size={24} style={{ color: '#ffffff' }} className="mb-2" />
                        <span className="text-xs text-center text-white/80 leading-tight">
                          {attachment.name.length > 15 ? attachment.name.substring(0, 15) + '...' : attachment.name}
                        </span>
                      </>
                    )}
                  </div>
                  
                  {/* Bottom label for images */}
                  {attachment.preview && (
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                      <span className="text-xs text-white/90 font-medium">
                        {attachment.type.split('/')[0]}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="px-6 py-6">
        <div className="flex items-end gap-4 p-4 rounded-3xl border" style={{ backgroundColor: 'rgba(40,40,50,0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(255,255,255,0.1)' }}>
          {/* Plus button */}
          <label className="cursor-pointer p-3 rounded-xl hover:bg-white/10 transition-colors flex-shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: '#ffffff' }}>
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="file"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                onDrop(files);
                e.target.value = '';
              }}
            />
          </label>

          {/* Text input */}
          <div className="flex-1 min-h-[32px] flex items-center">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyDown={handleKeyDown}
              placeholder="Message"
              disabled={isTyping}
              className="w-full resize-none border-0 px-0 py-2 text-lg placeholder:text-white/50 focus:ring-0 focus:outline-none transition-all disabled:opacity-50 bg-transparent"
              style={{ 
                minHeight: '32px', 
                maxHeight: '120px',
                color: '#ffffff'
              }}
            />
          </div>

          {/* Voice and send buttons */}
          <div className="flex gap-2 items-center flex-shrink-0">
            {!message.trim() && attachments.length === 0 && (
              <button
                type="button"
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 hover:shadow-lg"
                style={{ 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: '#ffffff'
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3zM19 10v1a7 7 0 0 1-14 0v-1a1 1 0 0 1 2 0v1a5 5 0 0 0 10 0v-1a1 1 0 0 1 2 0zM12 18.5a1 1 0 0 1 1 1V21a1 1 0 0 1-2 0v-1.5a1 1 0 0 1 1-1z"/>
                </svg>
              </button>
            )}
            
            {(message.trim() || attachments.length > 0) && (
              <button
                type="submit"
                disabled={isTyping}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all disabled:opacity-50 hover:scale-110 hover:shadow-xl"
                style={{ 
                  background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 15px rgba(79, 172, 254, 0.4)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};