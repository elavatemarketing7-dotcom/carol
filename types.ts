
export type AppState = 'landing' | 'quiz' | 'result';

export interface Question {
  id: number;
  text: string;
  options: string[];
}

export interface GalleryItem {
  id: string;
  url: string;
  category: string;
}
