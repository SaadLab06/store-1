export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered";

export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Product {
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
  category?: Category;
}

export interface Order {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  wilaya_code: string;
  commune: string;
  address: string;
  status: OrderStatus;
  total_dzd: number;
  shipping_dzd: number;
  created_at: string;
  user_id: string | null;
  order_items?: OrderItem[];
  wilaya?: Wilaya;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price_dzd: number;
  product?: Product;
}

export interface Wilaya {
  code: string;
  name_fr: string;
  name_ar: string;
  shipping_rate_dzd: number;
}

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  default_wilaya: string | null;
  default_address: string | null;
}

// Supabase Database type for typed client
export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      products: {
        Row: {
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
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string;
          price_dzd: number;
          category_id: string;
          specs?: Record<string, string>;
          images?: string[];
          stock_quantity?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          price_dzd?: number;
          category_id?: string;
          specs?: Record<string, string>;
          images?: string[];
          stock_quantity?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      orders: {
        Row: {
          id: string;
          customer_name: string;
          phone: string;
          email: string | null;
          wilaya_code: string;
          commune: string;
          address: string;
          status: OrderStatus;
          total_dzd: number;
          shipping_dzd: number;
          created_at: string;
          user_id: string | null;
        };
        Insert: {
          id?: string;
          customer_name: string;
          phone: string;
          email?: string | null;
          wilaya_code: string;
          commune: string;
          address: string;
          status?: OrderStatus;
          total_dzd: number;
          shipping_dzd: number;
          created_at?: string;
          user_id?: string | null;
        };
        Update: {
          id?: string;
          customer_name?: string;
          phone?: string;
          email?: string | null;
          wilaya_code?: string;
          commune?: string;
          address?: string;
          status?: OrderStatus;
          total_dzd?: number;
          shipping_dzd?: number;
          created_at?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          quantity: number;
          unit_price_dzd: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          quantity: number;
          unit_price_dzd: number;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          quantity?: number;
          unit_price_dzd?: number;
        };
        Relationships: [];
      };
      wilayas: {
        Row: {
          code: string;
          name_fr: string;
          name_ar: string;
          shipping_rate_dzd: number;
        };
        Insert: {
          code: string;
          name_fr: string;
          name_ar: string;
          shipping_rate_dzd: number;
        };
        Update: {
          code?: string;
          name_fr?: string;
          name_ar?: string;
          shipping_rate_dzd?: number;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string;
          default_wilaya: string | null;
          default_address: string | null;
        };
        Insert: {
          id: string;
          full_name: string;
          phone: string;
          default_wilaya?: string | null;
          default_address?: string | null;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string;
          default_wilaya?: string | null;
          default_address?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      create_order_with_items: {
        Args: {
          p_customer_name: string;
          p_phone: string;
          p_email: string | null;
          p_wilaya_code: string;
          p_commune: string;
          p_address: string;
          p_total_dzd: number;
          p_shipping_dzd: number;
          p_user_id: string | null;
          p_items: Array<{
            product_id: string;
            quantity: number;
            unit_price_dzd: number;
          }>;
        };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
