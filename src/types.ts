export interface Product {
  id: string;
  nameFa: string;
  nameEn: string;
  priceIrt: number;
  priceUsd: number;
  originalPriceIrt: number;
  originalPriceUsd: number;
  brandFa: string;
  brandEn: string;
  category: "women" | "brands" | "sale" | "handcrafts" | "printing";
  subCategoryFa: string;
  subCategoryEn: string;
  image: string;
  secondaryImage?: string;
  rating: number;
  stockCount: number;
  initialStock: number; // For scarcity percentage bar
  descriptionFa: string;
  descriptionEn: string;
  colors: { nameFa: string; nameEn: string; hex: string }[];
  sizes: string[];
  isAmazingOffer?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string; // hex or name
  selectedSize: string;
}

export interface TicketMessage {
  id: string;
  sender: "user" | "support" | "ai";
  text: string;
  timestamp: string;
}

export interface Ticket {
  id: string;
  title: string;
  departmentFa: string;
  departmentEn: string;
  status: "open" | "closed" | "pending";
  createdAt: string;
  messages: TicketMessage[];
}

export interface OrderItem {
  productId: string;
  productNameFa: string;
  productNameEn: string;
  quantity: number;
  price: number;
  color: string;
  size: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  trackingCode: string;
  items: OrderItem[];
}

export interface SmsCampaign {
  id: string;
  title: string;
  messageFa: string;
  messageEn: string;
  targetAudience: string;
  status: "scheduled" | "sent" | "draft";
  sentDate?: string;
  recipientCount: number;
}

export interface WalletTransaction {
  id: string;
  type: "deposit" | "withdraw" | "cashback";
  amount: number;
  date: string;
  descriptionFa: string;
  descriptionEn: string;
}

export interface Wallet {
  balance: number;
  currency: "IRT" | "USD";
  transactions: WalletTransaction[];
}

export interface BrandItem {
  id: string;
  nameFa: string;
  nameEn: string;
  logoUrl: string;
  descFa: string;
  descEn: string;
}

export interface RestockAlert {
  id: string;
  productId: string;
  productNameFa: string;
  productNameEn: string;
  email: string;
  createdAt: string;
  notified: boolean;
  notifiedAt?: string;
}

export interface SimulatedNotification {
  id: string;
  type: "restock" | "confirmation" | "system";
  titleFa: string;
  titleEn: string;
  bodyFa: string;
  bodyEn: string;
  email?: string;
  timestamp: string;
  read: boolean;
}

