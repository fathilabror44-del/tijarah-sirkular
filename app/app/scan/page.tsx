import { getRepository } from "@/lib/repositories";
import { ScanView } from "./ScanView";

export default async function ScanPage() {
  const repo = getRepository();
  const products = await repo.listProducts();
  return <ScanView products={products} />;
}
