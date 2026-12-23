import { Pizza } from "lucide-react";

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-left group">
      <span
        className={`flex items-center justify-center text-white shadow-md ${
          dark
            ? "w-9 h-9 rounded-xl bg-brandRed"
            : "w-10 h-10 rounded-xl bg-gradient-to-br from-brandRed to-brandOrange shadow-brandRed/20"
        }`}
      >
        <Pizza className="w-5 h-5" />
      </span>
      <span
        className={`font-display font-extrabold tracking-tight ${
          dark ? "text-2xl text-white" : "text-xl text-brandInk"
        }`}
      >
        Pizza<span className={dark ? "text-brandOrange" : "text-brandRed"}>Hub</span>
      </span>
    </span>
  );
}
