"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  ClipboardList,
  Crown,
  Pizza,
  PlusCircle,
  Receipt,
  ShoppingBag,
  Users,
  Utensils,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/types";

const SIDEBAR: Record<Role, { href: string; label: string; icon: typeof BarChart3 }[]> = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: BarChart3 },
    { href: "/dashboard/customer/orders", label: "My Orders", icon: ShoppingBag },
  ],
  vendor: [
    { href: "/dashboard/vendor", label: "Overview", icon: BarChart3 },
    { href: "/dashboard/vendor/my-items", label: "My Menu Items", icon: Utensils },
    { href: "/dashboard/vendor/add-item", label: "Add Menu Item", icon: PlusCircle },
    { href: "/dashboard/vendor/orders", label: "Customer Orders", icon: ClipboardList },
    { href: "/dashboard/vendor/subscription", label: "Subscription", icon: Crown },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: BarChart3 },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: Users },
    { href: "/dashboard/admin/menu", label: "Manage Menu Items", icon: Pizza },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: Receipt },
  ],
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser } = useApp();

  const segment = pathname.split("/")[2] as Role | undefined;

  useEffect(() => {
    if (!currentUser) {
      router.replace("/auth?mode=signin");
      return;
    }
    if (segment && segment !== currentUser.role) {
      router.replace(`/dashboard/${currentUser.role}`);
    }
  }, [currentUser, segment, router]);

  if (!currentUser) return null;

  if (currentUser.isBlocked) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-red-50 border border-red-200 rounded-3xl p-10 text-center">
          <h2 className="font-display text-2xl font-bold text-red-700 mb-2">
            Account Blocked
          </h2>
          <p className="text-sm text-red-600">
            Your account has been blocked by an administrator. Protected dashboard
            actions are disabled.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-white rounded-3xl border border-orange-900/10 p-4 h-fit space-y-1">
          <div className="px-3 py-2 mb-2 border-b border-orange-900/10">
            <p className="text-xs font-bold uppercase text-brandOrange">
              {currentUser.role} Portal
            </p>
            <p className="font-display font-bold text-lg">
              {currentUser.businessName || currentUser.name}
            </p>
          </div>

          {SIDEBAR[currentUser.role].map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                  active ? "bg-brandRed text-white" : "text-brandMuted hover:bg-brandCream"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </aside>

        {/* Dashboard Content */}
        <div className="lg:col-span-9 space-y-6">{children}</div>
      </div>
    </div>
  );
}
