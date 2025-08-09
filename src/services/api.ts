import type { BackendConfig } from '../types/chat';

export class ChatAPI {
  private config: BackendConfig;
  private ws: WebSocket | null = null;
  private wsReconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(config: BackendConfig) {
    this.config = config;
  }

  updateConfig(config: BackendConfig) {
    this.config = config;
  }

  // REST API Methods
  async sendMessage(message: string, attachments: File[] = []): Promise<any> {
    const formData = new FormData();
    formData.append('message', message);
    
    attachments.forEach((file, index) => {
      formData.append(`attachment_${index}`, file);
    });

    const response = await fetch(`${this.config.apiUrl}/chat`, {
      method: 'POST',
      body: formData,
      headers: {
        ...this.config.headers,
        // Don't set Content-Type for FormData - browser will set it with boundary
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  async getChatHistory(limit = 50): Promise<any> {
    const response = await fetch(`${this.config.apiUrl}/messages?limit=${limit}`, {
      headers: this.config.headers || {},
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  async clearHistory(): Promise<void> {
    const response = await fetch(`${this.config.apiUrl}/messages`, {
      method: 'DELETE',
      headers: this.config.headers || {},
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
  }

  // WebSocket Methods
  connectWebSocket(
    onMessage: (data: any) => void,
    onConnectionChange: (status: 'connected' | 'connecting' | 'disconnected') => void
  ) {
    if (!this.config.websocketUrl) {
      console.warn('WebSocket URL not configured');
      return;
    }

    if (this.ws?.readyState === WebSocket.OPEN) {
      return; // Already connected
    }

    onConnectionChange('connecting');

    this.ws = new WebSocket(this.config.websocketUrl);

    this.ws.onopen = () => {
      console.log('WebSocket connected');
      onConnectionChange('connected');
      this.wsReconnectAttempts = 0;
      
      // Send auth if available
      if (this.config.headers?.Authorization) {
        this.ws?.send(JSON.stringify({
          type: 'auth',
          token: this.config.headers.Authorization.replace('Bearer ', ''),
        }));
      }
    };

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    this.ws.onclose = () => {
      console.log('WebSocket disconnected');
      onConnectionChange('disconnected');
      this.ws = null;
      this.scheduleReconnect(onMessage, onConnectionChange);
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      onConnectionChange('disconnected');
    };
  }

  private scheduleReconnect(
    onMessage: (data: any) => void,
    onConnectionChange: (status: 'connected' | 'connecting' | 'disconnected') => void
  ) {
    if (this.wsReconnectAttempts < this.maxReconnectAttempts) {
      this.wsReconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.wsReconnectAttempts - 1);
      
      console.log(`Attempting to reconnect WebSocket in ${delay}ms (attempt ${this.wsReconnectAttempts})`);
      
      setTimeout(() => {
        this.connectWebSocket(onMessage, onConnectionChange);
      }, delay);
    }
  }

  sendWebSocketMessage(data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket not connected');
    }
  }

  disconnectWebSocket() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${this.config.apiUrl}/health`, {
        headers: this.config.headers || {},
      });
      return response.ok;
    } catch {
      return false;
    }
  }
}

// Default instance
export const chatAPI = new ChatAPI({
  apiUrl: 'http://localhost:3001/api',
  websocketUrl: 'ws://localhost:3001',
});