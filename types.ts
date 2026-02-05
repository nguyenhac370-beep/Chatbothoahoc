
export type Role = 'user' | 'model';

export interface Message {
  id: string;
  role: Role;
  text: string;
  image?: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}
