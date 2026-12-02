export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Mango Tree",
    price: 450,
    description: "Healthy mango fruit tree.",
  },
  {
    id: 2,
    name: "Lemon Tree",
    price: 250,
    description: "Fresh lemon fruit tree.",
  },
  {
    id: 3,
    name: "Guava Tree",
    price: 350,
    description: "High-quality guava tree.",
  },
  {
    id: 4,
    name: "Coconut Tree",
    price: 600,
    description: "Premium coconut tree.",
  },
  {
    id: 5,
    name: "Jackfruit Tree",
    price: 550,
    description: "Healthy jackfruit tree.",
  },
  {
    id: 6,
    name: "Orange Tree",
    price: 400,
    description: "Sweet orange fruit tree.",
  },
];