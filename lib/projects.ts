export interface Project {
  id: string
  title: string
  description: string
  category: string
  image: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Smart Home Automation',
    description: 'A smart home system that allows users to control their home devices remotely through a mobile app.',
    category: 'web',
    image: 'smart-home.jpg',
    featured: true,
  },
  {
    id: '2',
    title: 'AI Illustration Generator',
    description: 'An AI-powered tool that generates unique illustrations based on user input.',
    category: 'ai',
    image: 'ai-illustration.jpg',
    featured: true,
  },
  {
    id: '3',
    title: 'E-commerce Website',
    description: 'A fully functional e-commerce platform with payment integration and product management.',
    category: 'web',
    image: 'e-commerce.jpg',
    featured: false,
  },
  {
    id: '4',
    title: 'Fitness Tracking App',
    description: 'A mobile app that tracks users\' fitness activities and provides personalized workout plans.',
    category: 'mobile',
    image: 'fitness-app.jpg',
    featured: false,
  },
  {
    id: '5',
    title: 'Stock Market Predictor',
    description: 'An AI model that predicts stock market trends based on historical data.',
    category: 'ai',
    image: 'stock-predictor.jpg',
    featured: false,
  },
  {
    id: '6',
    title: 'Travel Blog',
    description: 'A responsive travel blog with beautiful imagery and interactive maps.',
    category: 'web',
    image: 'travel-blog.jpg',
    featured: false,
  },
]