export interface Banner {
  id: string;
  subtitle: string;
  title: string;
  priceLabel: string;
  image: string;
  alt: string;
  category: string;
}

export interface CategoryChip {
  id: string;
  title: string;
  amount: number;
  image: string;
  alt: string;
  filter: string;
}

export interface MenuGroup {
  id: string;
  title: string;
  items: string[];
}

export interface SidebarGroup {
  id: string;
  title: string;
  icon: string;
  alt: string;
  items: Array<{
    label: string;
    stock: string;
    filter: string;
  }>;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  group: string;
  image: string;
  hoverImage?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  badge?: string;
  badgeStyle?: 'default' | 'black' | 'pink';
  description?: string;
}

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CartItemView {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface SearchSuggestion {
  id: string;
  title: string;
  group: string;
  category: string;
  image: string;
}

export interface AccountProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  tier: string;
}

export interface ProductSection {
  id: string;
  title: string;
  productIds: string[];
}

export interface DealProduct extends Product {
  sold: number;
  available: number;
  expiresAt: string;
}

export interface Testimonial {
  name: string;
  title: string;
  image: string;
  quote: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  image: string;
  author: string;
  publishedAt: string;
}

export interface FooterDirectory {
  title: string;
  links: string[];
}

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}