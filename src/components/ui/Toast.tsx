"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Toast() {
  const { toast } = useApp();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2 ${
            toast.type === "error"
              ? "bg-red-600 text-white border-red-700"
              : toast.type === "info"
                ? "bg-stone-900 text-white border-stone-800"
                : "bg-emerald-700 text-white border-emerald-800"
          }`}
        >
          <AlertCircle
            className={`w-4 h-4 ${toast.type === "error" ? "" : "hidden"}`}
          />
          <CheckCircle2
            className={`w-4 h-4 ${toast.type === "error" ? "hidden" : ""}`}
          />
          <span>{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
