import type {
  Inventory,
  Product,
  Transaction,
  UserProfile,
} from "@/types";

export interface DataRepository {
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;
  listTransactions(): Promise<Transaction[]>;
  createTransaction(
    input: Omit<Transaction, "id" | "date" | "status">,
  ): Promise<Transaction>;
  getInventory(): Promise<Inventory>;
  recordPackagingReturn(): Promise<{ inventory: Inventory; awardedPoints: number }>;
  getCurrentUser(): Promise<UserProfile | null>;
}

import { MockRepository } from "./mock";

let cached: DataRepository | null = null;

export function getRepository(): DataRepository {
  if (cached) return cached;
  // TODO: branch on NEXT_PUBLIC_DATA_SOURCE === "supabase" to return SupabaseRepository
  cached = new MockRepository();
  return cached;
}
