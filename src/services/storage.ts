import type { Message } from '../types/chat';

const STORAGE_KEY = 'chatbot_messages';
const MAX_STORED_MESSAGES = 100;

export class MessageStorage {
  static saveMessages(messages: Message[]): void {
    try {
      // Keep only the latest messages to avoid localStorage quota issues
      const messagesToStore = messages.slice(-MAX_STORED_MESSAGES);
      const serialized = JSON.stringify(messagesToStore.map(msg => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
        // Don't store file objects, only metadata
        attachments: msg.attachments.map(att => ({
          ...att,
          file: undefined, // Remove file object
        }))
      })));
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
      console.warn('Failed to save messages to localStorage:', error);
    }
  }

  static loadMessages(): Message[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      return parsed.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    } catch (error) {
      console.warn('Failed to load messages from localStorage:', error);
      return [];
    }
  }

  static clearMessages(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear messages from localStorage:', error);
    }
  }

  static exportMessages(messages: Message[]): string {
    const exportData = {
      exportedAt: new Date().toISOString(),
      messages: messages.map(msg => ({
        id: msg.id,
        content: msg.content,
        sender: msg.sender,
        timestamp: msg.timestamp.toISOString(),
        attachments: msg.attachments.map(att => ({
          id: att.id,
          name: att.name,
          type: att.type,
          size: att.size,
        })),
      })),
    };

    return JSON.stringify(exportData, null, 2);
  }

  static async downloadExport(messages: Message[]): Promise<void> {
    try {
      const exportData = this.exportMessages(messages);
      const blob = new Blob([exportData], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `chat-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download export:', error);
    }
  }
}