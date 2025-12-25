
export interface DesignPlan {
  style: string;
  palette: string[];
  description: string;
  furnitureSuggestions: string[];
  lightingAdvice: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type AppView = 'home' | 'studio' | 'gallery' | 'chat' | 'about' | 'services' | 'contact';
