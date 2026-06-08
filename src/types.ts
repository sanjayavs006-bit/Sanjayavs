export interface DocTopic {
  id: string;
  title: string;
  category: string;
  content: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface DefiProblem {
  id: string;
  title: string;
  description: string;
  solution: string;
  iconName: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  visualType: 'earn' | 'borrow' | 'custody' | 'ctassets';
}

export interface CommunityRole {
  level: number;
  roleName: string;
  bagsReward: number;
  type: 'level' | 'access' | 'premium';
  description: string;
  requirements: string[];
}

export interface ArticleGuideline {
  step: number;
  title: string;
  description: string;
  tips: string[];
}
