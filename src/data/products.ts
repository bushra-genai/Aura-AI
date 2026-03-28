import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  sizes: string[];
  colors: string[];
  brand: string;
  description: string;
  isNew?: boolean;
  isTrending?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Cashmere Overcoat",
    price: 890,
    category: "Outerwear",
    image: product1,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Beige", "Black", "Navy"],
    brand: "AURA",
    description: "Luxurious cashmere-blend overcoat with a relaxed silhouette and notched lapels.",
    isNew: true,
  },
  {
    id: "2",
    name: "Silk Wrap Dress",
    price: 420,
    category: "Dresses",
    image: product2,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Burgundy"],
    brand: "AURA",
    description: "Elegant silk wrap dress with asymmetric hem and kimono sleeves.",
    isTrending: true,
  },
  {
    id: "3",
    name: "Tailored Blazer",
    price: 560,
    category: "Blazers",
    image: product3,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Black", "Navy"],
    brand: "AURA",
    description: "Sharp-shouldered blazer in Italian wool with a modern slim fit.",
  },
  {
    id: "4",
    name: "Leather Sneakers",
    price: 295,
    category: "Shoes",
    image: product4,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["White", "Black"],
    brand: "AURA",
    description: "Minimalist leather sneakers with a cushioned sole and clean lines.",
    isNew: true,
  },
  {
    id: "5",
    name: "Cable Knit Sweater",
    price: 340,
    category: "Knitwear",
    image: product5,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Grey", "Camel"],
    brand: "AURA",
    description: "Hand-finished cable knit sweater in premium merino wool.",
  },
  {
    id: "6",
    name: "Cargo Trousers",
    price: 280,
    category: "Trousers",
    image: product6,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Olive", "Black", "Sand"],
    brand: "AURA",
    description: "Relaxed-fit cargo trousers in heavy-weight cotton twill.",
    isTrending: true,
  },
  {
    id: "7",
    name: "Structured Bag",
    price: 750,
    category: "Accessories",
    image: product7,
    sizes: ["One Size"],
    colors: ["Black", "Tan"],
    brand: "AURA",
    description: "Architectural leather top-handle bag with adjustable strap.",
    isNew: true,
  },
  {
    id: "8",
    name: "Linen Camp Shirt",
    price: 195,
    category: "Shirts",
    image: product8,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "White", "Sage"],
    brand: "AURA",
    description: "Relaxed camp-collar shirt in lightweight washed linen.",
  },
];

export const categories = ["All", "Outerwear", "Dresses", "Blazers", "Shoes", "Knitwear", "Trousers", "Accessories", "Shirts"];
