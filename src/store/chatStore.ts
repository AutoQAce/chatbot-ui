import { create } from 'zustand';
import type { Message, ChatState, BackendConfig, Attachment } from '../types/chat';

interface ChatStore extends ChatState {
  config: BackendConfig;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updates: Partial<Message>) => void;
  setTyping: (isTyping: boolean) => void;
  setConnectionStatus: (status: ChatState['connectionStatus']) => void;
  setConfig: (config: BackendConfig) => void;
  clearMessages: () => void;
  sendMessage: (content: string, attachments?: Attachment[]) => Promise<void>;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isTyping: false,
  connectionStatus: 'disconnected',
  config: {
    apiUrl: 'http://localhost:3001/api',
    websocketUrl: 'ws://localhost:3001',
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: ['image/*', 'application/pdf', 'text/*', 'audio/*', 'video/*'],
  },

  addMessage: (message) => {
    const newMessage: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    
    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },

  updateMessage: (id, updates) => {
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, ...updates } : msg
      ),
    }));
  },

  setTyping: (isTyping) => set({ isTyping }),
  
  setConnectionStatus: (status) => set({ connectionStatus: status }),
  
  setConfig: (config) => set({ config }),
  
  clearMessages: () => set({ messages: [] }),

  sendMessage: async (content, attachments = []) => {
    const { addMessage, config, setTyping } = get();
    
    // Add user message
    const userMessage: Omit<Message, 'id' | 'timestamp'> = {
      content,
      attachments,
      sender: 'user',
      status: 'sending',
    };
    
    addMessage(userMessage);
    
    try {
      const formData = new FormData();
      formData.append('message', content);
      
      // Add attachments to form data
      attachments.forEach((attachment, index) => {
        if (attachment.file) {
          formData.append(`attachment_${index}`, attachment.file);
        }
      });

      setTyping(true);
      
      const response = await fetch(`${config.apiUrl}/chat`, {
        method: 'POST',
        body: formData,
        headers: config.headers || {},
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Add bot response
      addMessage({
        content: data.message || data.response || 'No response from server',
        attachments: data.attachments || [],
        sender: 'bot',
        status: 'sent',
      });
      
    } catch (error) {
      console.error('Error sending message:', error);
      addMessage({
        content: 'Sorry, there was an error processing your message.',
        attachments: [],
        sender: 'bot',
        status: 'error',
      });
    } finally {
      setTyping(false);
    }
  },
}));