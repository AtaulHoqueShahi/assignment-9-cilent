"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/types";
import Logo from "@/components/ui/Logo";

const DEMO_ROLES: ("guest" | Role)[] = ["guest", "customer", "vendor", "admin"];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, switchRoleDemo, logout } = useApp();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close menus on navigation (state adjustment during render pattern).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setProfileOpen(false);
    setMobileOpen(false);
  }

  const navLinkClass = (active: boolean) =>
    active ? "text-brandRed" : "text-brandMuted hover:text-brandInk";

  const dashboardLabel = currentUser
    ? currentUser.role === "vendor"
      ? "Vendor Dashboard"
      : currentUser.role === "admin"
        ? "Admin Dashboard"
        : "Customer Dashboard"
    : "";

  const goDashboard = () => {
    if (!currentUser) {
      router.push("/auth?mode=signin");
      return;
    }
    router.push(`/dashboard/${currentUser.role}`);
  };

  const mobileLinkClass =
    "flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-brandInk hover:bg-brandCream";

  return (
    <header className="sticky top-0 z-40 glass-nav border-b border-orange-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link href="/" aria-label="PizzaHub home">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className={navLinkClass(pathname === "/")}>
            Home
          </Link>
          <Link href="/menu" className={navLinkClass(pathname === "/menu")}>
            Browse Menu
          </Link>
          {currentUser && (
            <button
              onClick={goDashboard}
              className={navLinkClass(pathname.startsWith("/dashboard"))}
            >
              {dashboardLabel}
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Role Switcher for Demo Testing (mock preview only) */}
          <div className="hidden sm:flex items-center bg-white border border-orange-900/15 rounded-full p-1 text-xs">
            {DEMO_ROLES.map((r) => {
              const active = (r === "guest" && !currentUser) || currentUser?.role === r;
              return (
                <button
                  key={r}
                  onClick={() => switchRoleDemo(r)}
                  className={`px-2.5 py-1 rounded-full capitalize font-semibold transition ${
                    active ? "bg-brandRed text-white" : "text-brandMuted hover:text-brandInk"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>

          {!currentUser ? (
            <div className="flex items-center gap-2">
              <Link
                href="/auth?mode=signin"
                className="px-3.5 py-2 rounded-xl text-sm font-semibold text-brandInk hover:bg-orange-100/70 transition"
              >
                Sign In
              </Link>
              <Link
                href="/auth?mode=signup"
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-brandRed text-white hover:bg-red-800 transition shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setProfileOpen((p) => !p)}
                className="flex items-center gap-2 bg-white border border-orange-900/15 rounded-full pl-1.5 pr-3 py-1 hover:border-brandRed/40 transition"
              >
                <Image
                  src={currentUser.image}
                  alt={currentUser.name}
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-sm font-semibold max-w-[110px] truncate">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-4 h-4 text-brandMuted" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-orange-900/10 py-2 z-50">
                  <div className="px-4 py-2 border-b border-orange-900/10">
                    <p className="text-sm font-bold">{currentUser.name}</p>
                    <p className="text-xs text-brandMuted capitalize">
                      Role: {currentUser.role}
                      {currentUser.subscriptionPlan ? ` • ${currentUser.subscriptionPlan}` : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      goDashboard();
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-brandCream flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4 text-brandRed" />
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      router.push("/settings");
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-brandCream flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4 text-brandOrange" />
                    Profile Settings
                  </button>
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-orange-900/15 text-brandInk"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation (added; original prototype only had desktop nav) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-orange-900/10 bg-brandCream px-4 py-3 space-y-1">
          <Link href="/" className={mobileLinkClass}>
            Home
          </Link>
          <Link href="/menu" className={mobileLinkClass}>
            Browse Menu
          </Link>
          {currentUser && (
            <button onClick={goDashboard} className={`${mobileLinkClass} w-full text-left`}>
              {dashboardLabel}
            </button>
          )}
          <div className="flex sm:hidden items-center gap-2 px-1 pt-2 pb-1">
            <span className="text-xs font-bold uppercase text-brandMuted">Demo role:</span>
            <div className="flex items-center bg-white border border-orange-900/15 rounded-full p-1 text-xs">
              {DEMO_ROLES.map((r) => {
                const active = (r === "guest" && !currentUser) || currentUser?.role === r;
                return (
                  <button
                    key={r}
                    onClick={() => switchRoleDemo(r)}
                    className={`px-2.5 py-1 rounded-full capitalize font-semibold transition ${
                      active ? "bg-brandRed text-white" : "text-brandMuted hover:text-brandInk"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
          {currentUser && (
            <>
              <button
                onClick={() => router.push("/settings")}
                className={`${mobileLinkClass} w-full text-left`}
              >
                Profile Settings
              </button>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 text-left"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
