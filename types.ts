
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export enum Page {
  Home = 'Home',
  Services = 'Services',
  Testimonials = 'Testimonials',
  Contact = 'Contact'
}
