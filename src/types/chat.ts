export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
  file?: File;
  preview?: string;
}

export interface Message {
  id: string;
  content: string;
  attachments: Attachment[];
  sender: 'user' | 'bot';
  timestamp: Date;
  status?: 'sending' | 'sent' | 'error';
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  connectionStatus: 'connected' | 'connecting' | 'disconnected';
}

export interface BackendConfig {
  apiUrl: string;
  websocketUrl?: string;
  headers?: Record<string, string>;
  maxFileSize?: number;
  allowedFileTypes?: string[];
}