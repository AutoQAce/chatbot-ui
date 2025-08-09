/**
 * Backend Configuration Example
 * 
 * Copy this file to `src/config/backend.ts` and update with your actual backend details
 */

import { useChatStore } from '../store/chatStore';

export const initializeBackend = () => {
  const { setConfig } = useChatStore.getState();

  // Configure your backend endpoints
  setConfig({
    // Backend API Configuration
    apiUrl: 'https://your-backend-api.com/api',  // Your REST API base URL
    websocketUrl: 'wss://your-backend-api.com/ws',  // WebSocket URL (optional)
    
    // Authentication Headers
    headers: {
      'Authorization': 'Bearer your-jwt-token-here',
      'X-API-Key': 'your-api-key-here',
      'Content-Type': 'application/json',
    },
    
    // File Upload Configuration
    maxFileSize: 10 * 1024 * 1024, // 10MB in bytes
    allowedFileTypes: [
      'image/*',           // All image types
      'application/pdf',   // PDF documents
      'text/plain',        // Text files
      'text/markdown',     // Markdown files
      'application/json',  // JSON files
      'audio/*',           // Audio files
      'video/*',           // Video files (be careful with size limits)
      'application/msword', // Word documents
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    ],
    
    // Chat Configuration
    enableWebSocket: true,  // Set to false to use REST API only
    messageHistoryLimit: 100,  // Number of messages to keep in memory
    typingIndicatorDelay: 1000,  // Delay in ms before showing typing indicator
    
    // UI Configuration
    showTimestamps: true,
    enableFileUploads: true,
    enableAudioMessages: false,  // Future feature
    autoScrollToBottom: true,
  });
};

/**
 * Example Backend Endpoints Your Server Should Implement:
 * 
 * POST /api/chat
 * - Accepts: multipart/form-data
 * - Fields: message (string), attachments (files)
 * - Returns: { message: string, attachments?: Attachment[] }
 * 
 * GET /api/messages?limit=50&offset=0
 * - Returns: { messages: Message[], total: number }
 * 
 * DELETE /api/messages
 * - Clears chat history
 * - Returns: 204 No Content
 * 
 * GET /api/health
 * - Health check endpoint
 * - Returns: { status: "ok", timestamp: string }
 * 
 * WebSocket /ws
 * - Real-time messaging (optional)
 * - Message types: message, typing, error, auth
 */

/**
 * Environment-specific configurations
 */
export const environments = {
  development: {
    apiUrl: 'http://localhost:8000/api',
    websocketUrl: 'ws://localhost:8000/ws',
    headers: {
      'Content-Type': 'application/json',
    },
  },
  
  staging: {
    apiUrl: 'https://staging-api.yourcompany.com/api',
    websocketUrl: 'wss://staging-api.yourcompany.com/ws',
    headers: {
      'Authorization': 'Bearer staging-token',
      'Content-Type': 'application/json',
    },
  },
  
  production: {
    apiUrl: 'https://api.yourcompany.com/api',
    websocketUrl: 'wss://api.yourcompany.com/ws',
    headers: {
      'Authorization': 'Bearer production-token',
      'Content-Type': 'application/json',
    },
  },
};

/**
 * Usage in your app:
 * 
 * 1. Copy this file to src/config/backend.ts
 * 2. Update the configuration values
 * 3. Import and call in your main App component:
 * 
 * import { initializeBackend } from './config/backend';
 * 
 * function App() {
 *   useEffect(() => {
 *     initializeBackend();
 *   }, []);
 * 
 *   return <ChatContainer />;
 * }
 */