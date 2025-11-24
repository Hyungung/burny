export type AppState = 'intro' | 'quiz' | 'loading' | 'result';

export interface Question {
  id: number;
  type: 'radio' | 'text' | 'number';
  key: string;
  question: string;
  options?: { text: string; value: string }[];
}

export interface Answers {
  [key: string]: string;
}

export interface ClothingRecommendation {
  product_name: string;
  brand: string;
  description: string;
  reason: string;
  image_search_term: string;
}

export interface BagRecommendation {
  product_name: string;
  brand: string;
  description: string;
  reason: string;
  image_search_term: string;
}

export interface Recommendation {
  title: string;
  overall_concept: string;
  clothing: ClothingRecommendation[];
  bag: BagRecommendation;
}