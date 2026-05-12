import type {
  DataRepository,
} from "@/lib/repositories";
import type {
  Inventory,
  Product,
  Transaction,
  UserProfile,
} from "@/types";
import {
  DEMO_USER,
  INITIAL_INVENTORY,
  INITIAL_TRANSACTIONS,
  MOCK_PRODUCTS,
} from "@/lib/mock/data";

export class MockRepository implements DataRepository {
  private products: Product[] = [...MOCK_PRODUCTS];
  private transactions: Transaction[] = [...INITIAL_TRANSACTIONS];
  private inventory: Inventory = { ...INITIAL_INVENTORY };
  private user: UserProfile = { ...DEMO_USER };

  async listProducts() {
    return [...this.products];
  }

  async getProduct(id: string) {
    return this.products.find((p) => p.id === id) ?? null;
  }

  async listTransactions() {
    return [...this.transactions];
  }

  async createTransaction(
    input: Omit<Transaction, "id" | "date" | "status">,
  ): Promise<Transaction> {
    const trx: Transaction = {
      ...input,
      id: `TRX-${9904 + this.transactions.length}`,
      date: "Hari Ini",
      status: "Diproses",
    };
    this.transactions = [trx, ...this.transactions];
    return trx;
  }

  async getInventory() {
    return { ...this.inventory };
  }

  async recordPackagingReturn() {
    this.inventory = { ...this.inventory, botolKaca: this.inventory.botolKaca + 1 };
    this.user = {
      ...this.user,
      circularPoints: this.user.circularPoints + 50,
      ecoImpactGrams: this.user.ecoImpactGrams + 150,
      packagingReturned: this.user.packagingReturned + 1,
    };
    return { inventory: { ...this.inventory }, awardedPoints: 50 };
  }

  async getCurrentUser() {
    return { ...this.user };
  }
}
