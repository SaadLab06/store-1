import React from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { customerLogout } from "@/lib/actions/customer-auth";
import { Button } from "@/components/ui/button";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-background">
      {user && (
        <div className="border-b border-border bg-muted">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            <nav className="flex items-center gap-6">
              <Link
                href="/account/orders"
                className="text-sm text-foreground hover:text-accent transition-colors"
              >
                My Orders
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">
                {user.email}
              </span>
              <form action={customerLogout}>
                <Button type="submit" variant="ghost" size="sm">
                  Logout
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
