export type PackagingType = "Botol Kaca" | "Kardus Daur Ulang" | "Pouch Plastik";

export interface UMKM {
  id: string;
  name: string;
  slug: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  umkm: string;
  packaging: PackagingType;
  points: number;
  rating: number;
  sold: number;
  img: string;
  halalCertId?: string;
  composition?: string;
}

export type TransactionStatus = "Diproses" | "Dikirim" | "Selesai" | "Batal";

export interface Transaction {
  id: string;
  date: string;
  user: string;
  productId: string;
  productName: string;
  amount: number;
  status: TransactionStatus;
}

export interface Inventory {
  botolKaca: number;
  kardus: number;
  pouch: number;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  circularPoints: number;
  ecoImpactGrams: number;
  packagingReturned: number;
}
