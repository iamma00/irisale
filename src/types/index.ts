export type Language = "urdu" | "english" | "hindi";
export type Category = string;

export interface Book {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: Language;
  category: Category;
  coverImage: string;
  featured: boolean;
  rating?: number;
}

export interface Audiobook {
  id: string;
  title: string;
  slug: string;
  author: string;
  description: string;
  language: Language;
  category: Category;
  coverImage: string;
  audioUrl: string;
  duration: number; // in minutes
  featured: boolean;
  rating?: number;
}

export interface SEOMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
}
