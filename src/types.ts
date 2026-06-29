export interface Product {
  id: string;
  name: string;
  category: string;
  sku: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  image: string;
  brochureUrl: string;
}

export interface Brand {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  featuredProductIds: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
  imageUrl: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  avatarUrl: string;
  rating: number;
}
