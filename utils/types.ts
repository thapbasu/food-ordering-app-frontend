export interface Category {
    _id?: string;
    name: string;
    image: string;
  }
  
  export interface Product {
    _id?: string;
    name: string;
    description?: string;
    price: number;
    image: string;
    category: string;
    rating?: number;
    badges?: string[];
  }
  