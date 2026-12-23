"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Logo from "@/components/ui/Logo";
import XLogo from "@/components/ui/XLogo";

export default function Footer() {
  const router = useRouter();
  const { currentUser } = useApp();

  const goDashboard = () => {
    if (!currentUser) {
      router.push("/auth?mode=signin");
      return;
    }
    router.push(`/dashboard/${currentUser.role}`);
  };

  return (
    <footer className="bg-brandInk text-stone-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <Logo dark />
          <p className="text-sm text-stone-400 max-w-md">
            Role-based pizza ordering &amp; delivery platform connecting local woodfired
            kitchens, customers, and administrators.
          </p>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-3">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-white">
                Browse Menu
              </Link>
            </li>
            <li>
              <button onClick={goDashboard} className="hover:text-white">
                Dashboard
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm mb-3">Contact &amp; Social</h4>
          <p className="text-sm text-stone-400 mb-3">hello@pizzahub.io • Dhaka, BD</p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="PizzaHub on X"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
          >
            <XLogo className="w-4 h-4" />
            Follow on X
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-stone-500">
        © 2026 PizzaHub. All rights reserved.
      </div>
    </footer>
  );
}
