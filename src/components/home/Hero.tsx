"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pizza-pattern border-b border-orange-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-brandRed text-xs font-bold uppercase tracking-wider">
            <Flame className="w-4 h-4" />
            Woodfired Local Pizzerias
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-brandInk">
            Hot &amp; Fresh Pizza <span className="text-brandRed">Delivered</span> to Your
            Door
          </h1>
          <p className="text-base sm:text-lg text-brandMuted max-w-2xl leading-relaxed">
            Discover artisan kitchens, hand-stretched sourdough pies, and gourmet sides.
            Order seamlessly with real-time status tracking and verified local vendors.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/menu"
              className="px-6 py-3.5 rounded-xl bg-brandRed text-white font-semibold hover:bg-red-800 transition shadow-lg shadow-brandRed/25 flex items-center gap-2"
            >
              Explore Pizza Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#featured"
              className="px-6 py-3.5 rounded-xl bg-white border border-orange-900/15 font-semibold text-brandInk hover:border-brandOrange transition"
            >
              Featured Slices
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-stone-100">
            <Image
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=80"
              alt="Freshly baked woodfired pizza"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3.5 flex items-center justify-between shadow-md">
              <div>
                <p className="text-xs font-bold uppercase text-brandOrange">
                  Avg. Delivery
                </p>
                <p className="font-display text-lg font-bold text-brandInk">28–35 mins</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase text-emerald-700">Rating</p>
                <p className="font-display text-lg font-bold text-brandInk">4.9 ★</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
