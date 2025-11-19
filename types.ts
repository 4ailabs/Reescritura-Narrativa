export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
}

export interface RewriteOption {
  label: string; // "Opción A (Compasiva)"
  type: 'compassionate' | 'resource' | 'scientific';
  text: string;
}

export interface NeuroResponse {
  validation: string;
  translation: string;
  options: RewriteOption[];
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string | NeuroResponse; // User sends string, AI returns structured object
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}