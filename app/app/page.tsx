import { getRepository } from "@/lib/repositories";
import { CatalogView } from "./CatalogView";

export default async function CatalogPage() {
  const repo = getRepository();
  const products = await repo.listProducts();
  return <CatalogView products={products} />;
}
