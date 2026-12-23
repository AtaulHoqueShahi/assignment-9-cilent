import { Clock, Flame, ShieldCheck } from "lucide-react";
import Hero from "@/components/home/Hero";
import MenuSection from "@/components/pizza/MenuSection";
import { FEATURES, TESTIMONIALS } from "@/data/mock";

const FEATURE_ICONS = {
  flame: Flame,
  "shield-check": ShieldCheck,
  clock: Clock,
} as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <MenuSection featured />

      {/* Why Choose PizzaHub */}
      <section className="bg-white border-y border-orange-900/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-brandRed mb-1">
              The PizzaHub Edge
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Why Choose PizzaHub?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => {
              const Icon = FEATURE_ICONS[f.icon];
              return (
                <div
                  key={f.title}
                  className="p-6 rounded-3xl bg-brandCream border border-orange-900/10"
                >
                  <div className="w-11 h-11 rounded-2xl bg-brandRed/10 text-brandRed flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-sm text-brandMuted leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-center mb-10">
          Customer Testimonials
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="bg-white p-6 rounded-3xl border border-orange-900/10 shadow-sm"
            >
              <p className="text-sm text-brandInk italic mb-4">“{t.quote}”</p>
              <p className="font-bold text-sm">{t.author}</p>
              <p className="text-xs text-brandMuted">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
