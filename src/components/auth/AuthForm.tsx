"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/types";

type AuthMode = "signin" | "signup";

export default function AuthForm() {
  const searchParams = useSearchParams();
  const { notify, signInWithEmail, registerDemoUser } = useApp();

  const [authMode, setAuthMode] = useState<AuthMode>(() =>
    searchParams.get("mode") === "signup" ? "signup" : "signin",
  );
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authRole, setAuthRole] = useState<Exclude<Role, "admin">>("customer");

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (authMode === "signup") {
      const hasUpper = /[A-Z]/.test(authPassword);
      const hasLower = /[a-z]/.test(authPassword);
      if (authPassword.length < 6 || !hasUpper || !hasLower) {
        notify("Password must be 6+ chars with uppercase & lowercase letters.", "error");
        return;
      }
      registerDemoUser({ name: authName, email: authEmail, role: authRole });
    } else {
      signInWithEmail(authEmail);
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-orange-900/15 text-sm";
  const labelClass = "block text-xs font-bold uppercase text-brandMuted mb-1";

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-orange-900/10 p-8 shadow-lg">
        <div className="flex gap-2 mb-6 bg-brandCream p-1 rounded-xl">
          <button
            onClick={() => setAuthMode("signin")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
              authMode === "signin" ? "bg-brandRed text-white" : "text-brandMuted"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setAuthMode("signup")}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
              authMode === "signup" ? "bg-brandRed text-white" : "text-brandMuted"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {authMode === "signup" && (
            <div>
              <label className={labelClass} htmlFor="auth-name">
                Full Name
              </label>
              <input
                id="auth-name"
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
          )}
          <div>
            <label className={labelClass} htmlFor="auth-email">
              Email
            </label>
            <input
              id="auth-email"
              required
              type="email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="amina@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              required
              type="password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="Min 6 chars, 1 upper & 1 lower"
              className={inputClass}
            />
          </div>
          {authMode === "signup" && (
            <div>
              <label className={labelClass} htmlFor="auth-role">
                Account Role
              </label>
              <select
                id="auth-role"
                value={authRole}
                onChange={(e) =>
                  setAuthRole(e.target.value as Exclude<Role, "admin">)
                }
                className={inputClass}
              >
                <option value="customer">Customer</option>
                <option value="vendor">Vendor (Restaurant Owner)</option>
              </select>
            </div>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brandRed text-white font-semibold hover:bg-red-800 transition"
          >
            {authMode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
