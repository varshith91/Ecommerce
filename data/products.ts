export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
  description: string;
}

export const products: Product[] = [
  { id: "1", name: "Runner Pro Shoes", price: 89.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop", category: "shoes", tags: ["running", "gym", "sport", "budget"], description: "Lightweight running shoes perfect for daily training and gym sessions." },
  { id: "2", name: "Classic White Sneakers", price: 69.99, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop", category: "shoes", tags: ["casual", "fashion", "everyday"], description: "Timeless white sneakers that go with any outfit." },
  { id: "3", name: "Tech Backpack", price: 49.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop", category: "bags", tags: ["laptop", "travel", "tech", "budget"], description: "Durable backpack with padded laptop compartment and multiple pockets." },
  { id: "4", name: "Wireless Earbuds", price: 39.99, image: "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=400&h=300&fit=crop", category: "electronics", tags: ["music", "gym", "wireless", "budget"], description: "Premium sound quality with noise isolation, perfect for workouts." },
  { id: "5", name: "Fitness Watch", price: 129.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop", category: "electronics", tags: ["fitness", "health", "sport", "tech"], description: "Track your workouts, heart rate, and daily activity." },
  { id: "6", name: "Yoga Mat Premium", price: 29.99, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop", category: "fitness", tags: ["yoga", "gym", "exercise", "budget"], description: "Non-slip premium yoga mat with carrying strap." },
  { id: "7", name: "Running Shorts", price: 34.99, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=300&fit=crop", category: "clothing", tags: ["running", "gym", "sport", "budget"], description: "Breathable quick-dry shorts for any workout." },
  { id: "8", name: "Premium Hoodie", price: 59.99, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop", category: "clothing", tags: ["casual", "fashion", "comfort"], description: "Soft cotton blend hoodie for everyday comfort." },
];
