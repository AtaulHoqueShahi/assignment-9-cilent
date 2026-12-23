import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Toast from "@/components/ui/Toast";
import ItemDetailsModal from "@/components/modals/ItemDetailsModal";
import OrderModal from "@/components/modals/OrderModal";
import StripeModal from "@/components/modals/StripeModal";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PizzaHub — Hot & Fresh Pizza Ordering & Delivery Platform",
  description:
    "Role-based pizza ordering & delivery platform connecting local woodfired kitchens, customers, and administrators.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brandCream text-brandInk font-sans">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toast />
          <ItemDetailsModal />
          <OrderModal />
          <StripeModal />
        </AppProvider>
      </body>
    </html>
  );
}
