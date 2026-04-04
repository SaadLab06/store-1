import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDZD } from "@/lib/utils";
import { DeleteProductButton } from "@/components/admin/delete-product-button";

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price_dzd: number;
  category_id: string;
  specs: Record<string, string>;
  images: string[];
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
  category: { id: string; name: string; slug: string; sort_order: number } | null;
};

export default async function AdminProductsPage() {
  const supabase = await createClient();

  const { data: productsRaw } = await supabase
    .from("products")
    .select("id, name, slug, description, price_dzd, category_id, specs, images, stock_quantity, is_active, created_at, category:categories(id, name, slug, sort_order)")
    .order("created_at", { ascending: false });

  const products = (productsRaw ?? []) as ProductRow[];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground">Products</h1>
        <Link href="/admin/products/new">
          <Button>Add Product</Button>
        </Link>
      </div>

      <div className="bg-muted border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Image
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Name
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Category
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Price
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Stock
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Status
              </th>
              <th className="text-left px-4 py-3 text-muted-foreground font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  No products yet.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-border last:border-0 hover:bg-background/50 transition-colors"
                >
                  <td className="px-4 py-3">
                    {product.images?.[0] ? (
                      <div className="relative w-12 h-12 rounded-md overflow-hidden bg-background flex-shrink-0">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-md bg-background flex items-center justify-center text-muted-foreground text-xs">
                        No img
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {product.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {product.category?.name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    {formatDZD(product.price_dzd)}
                  </td>
                  <td className="px-4 py-3 text-foreground">
                    {product.stock_quantity}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={product.is_active ? "success" : "outline"}>
                      {product.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/products/${product.id}/edit`}>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </Link>
                      <DeleteProductButton productId={product.id} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
