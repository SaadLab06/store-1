"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { Product, Category } from "@/types/database";

interface ProductFormProps {
  product?: Product;
  categories: Category[];
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ProductForm({ product, categories }: ProductFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(String(product?.price_dzd ?? ""));
  const [categoryId, setCategoryId] = useState(product?.category_id ?? "");
  const [stock, setStock] = useState(String(product?.stock_quantity ?? "0"));
  const [isActive, setIsActive] = useState(product?.is_active ?? true);

  const [specs, setSpecs] = useState<{ key: string; value: string }[]>(
    product?.specs
      ? Object.entries(product.specs).map(([key, value]) => ({ key, value }))
      : []
  );

  const [images, setImages] = useState<string[]>(product?.images ?? []);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setName(val);
    if (!product) {
      setSlug(slugify(val));
    }
  }

  function addSpec() {
    setSpecs((prev) => [...prev, { key: "", value: "" }]);
  }

  function removeSpec(index: number) {
    setSpecs((prev) => prev.filter((_, i) => i !== index));
  }

  function updateSpec(index: number, field: "key" | "value", val: string) {
    setSpecs((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: val } : s))
    );
  }

  function addImage() {
    setImages((prev) => [...prev, ""]);
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function updateImage(index: number, val: string) {
    setImages((prev) => prev.map((img, i) => (i === index ? val : img)));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const specsObj: Record<string, string> = {};
    for (const { key, value } of specs) {
      if (key.trim()) specsObj[key.trim()] = value;
    }

    const formData = new FormData();
    formData.set("name", name);
    formData.set("slug", slug);
    formData.set("description", description);
    formData.set("price_dzd", price);
    formData.set("category_id", categoryId);
    formData.set("stock_quantity", stock);
    formData.set("is_active", String(isActive));
    formData.set("specs", JSON.stringify(specsObj));
    formData.set(
      "images",
      JSON.stringify(images.filter((img) => img.trim() !== ""))
    );

    startTransition(async () => {
      let result;
      if (product) {
        result = await updateProduct(product.id, formData);
      } else {
        result = await createProduct(formData);
      }

      if (!result.success) {
        setError(result.error ?? "Something went wrong");
        return;
      }

      router.push("/admin/products");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {error && (
        <div className="rounded-md bg-danger/10 border border-danger/20 px-3 py-2 text-sm text-danger">
          {error}
        </div>
      )}

      {/* Name */}
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground">Name</label>
        <Input
          value={name}
          onChange={handleNameChange}
          placeholder="Product name"
          required
        />
      </div>

      {/* Slug */}
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground">Slug</label>
        <Input
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="product-slug"
          required
        />
      </div>

      {/* Description */}
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Product description"
          rows={4}
          className="flex w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background focus:border-accent disabled:cursor-not-allowed disabled:opacity-50 resize-none"
        />
      </div>

      {/* Price and Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-foreground">
            Price (DZD)
          </label>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0"
            min="1"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-foreground">
            Stock Quantity
          </label>
          <Input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="0"
            min="0"
            required
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1">
        <label className="text-sm font-medium text-foreground">Category</label>
        <Select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </Select>
      </div>

      {/* Is Active */}
      <div className="flex items-center gap-3">
        <input
          id="is_active"
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="h-4 w-4 rounded border-border bg-muted text-accent focus:ring-accent"
        />
        <label
          htmlFor="is_active"
          className="text-sm font-medium text-foreground"
        >
          Active (visible in storefront)
        </label>
      </div>

      {/* Specs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Specifications
          </label>
          <Button type="button" variant="outline" size="sm" onClick={addSpec}>
            Add Spec
          </Button>
        </div>
        {specs.length === 0 && (
          <p className="text-xs text-muted-foreground">No specs added yet.</p>
        )}
        <div className="space-y-2">
          {specs.map((spec, i) => (
            <div key={i} className="flex gap-2 items-center">
              <Input
                value={spec.key}
                onChange={(e) => updateSpec(i, "key", e.target.value)}
                placeholder="Key"
                className="flex-1"
              />
              <Input
                value={spec.value}
                onChange={(e) => updateSpec(i, "value", e.target.value)}
                placeholder="Value"
                className="flex-1"
              />
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => removeSpec(i)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Images */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Image URLs
          </label>
          <Button type="button" variant="outline" size="sm" onClick={addImage}>
            Add Image URL
          </Button>
        </div>
        {images.length === 0 && (
          <p className="text-xs text-muted-foreground">No images added yet.</p>
        )}
        <div className="space-y-2">
          {images.map((img, i) => (
            <div key={i} className="flex gap-2 items-center">
              <Input
                value={img}
                onChange={(e) => updateImage(i, e.target.value)}
                placeholder="https://example.com/image.jpg"
                type="url"
                className="flex-1"
              />
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => removeImage(i)}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending
            ? product
              ? "Saving…"
              : "Creating…"
            : product
            ? "Save Changes"
            : "Create Product"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
