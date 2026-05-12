import type { Product, Transaction, Inventory, UserProfile } from "@/types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p_1",
    name: "Madu Hutan Liar Rinjani",
    price: 65000,
    umkm: "Lebah Berkah",
    packaging: "Botol Kaca",
    points: 50,
    rating: 4.9,
    sold: 128,
    img: "https://images.unsplash.com/photo-1587049352847-4d4b1ed74810?auto=format&fit=crop&q=80&w=400",
    halalCertId: "ID32110000123450921",
    composition: "100% Madu Murni. Tanpa pemanis buatan, tanpa pengawet.",
  },
  {
    id: "p_2",
    name: "Sabun Herbal VCO Alami",
    price: 25000,
    umkm: "Nisa Kosmetik",
    packaging: "Kardus Daur Ulang",
    points: 20,
    rating: 4.8,
    sold: 85,
    img: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&q=80&w=400",
    halalCertId: "ID32110000098761234",
    composition: "VCO, minyak zaitun, ekstrak madu. Tanpa SLS, paraben.",
  },
  {
    id: "p_3",
    name: "Kopi Arabika Sembalun",
    price: 45000,
    umkm: "Kopi Gumi",
    packaging: "Pouch Plastik",
    points: 30,
    rating: 5.0,
    sold: 342,
    img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400",
    halalCertId: "ID32110000055554441",
    composition: "100% biji kopi arabika single-origin Sembalun, Lombok Timur.",
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "TRX-9901",
    date: "31 Mar 2026",
    user: "Ibu Fatimah",
    productId: "p_1",
    productName: "Madu Hutan Liar Rinjani",
    amount: 65000,
    status: "Selesai",
  },
  {
    id: "TRX-9902",
    date: "30 Mar 2026",
    user: "Pak Ahmad",
    productId: "p_2",
    productName: "Sabun Herbal VCO Alami",
    amount: 25000,
    status: "Dikirim",
  },
  {
    id: "TRX-9903",
    date: "29 Mar 2026",
    user: "Siti Aisyah",
    productId: "p_3",
    productName: "Kopi Arabika Sembalun",
    amount: 90000,
    status: "Selesai",
  },
];

export const INITIAL_INVENTORY: Inventory = {
  botolKaca: 24,
  kardus: 15,
  pouch: 8,
};

export const DEMO_USER: UserProfile = {
  id: "u_demo",
  fullName: "Fatimah Az-Zahra",
  email: "fatimah@example.com",
  circularPoints: 150,
  ecoImpactGrams: 450,
  packagingReturned: 12,
};
