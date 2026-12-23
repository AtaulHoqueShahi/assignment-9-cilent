export default function StatCard({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="bg-white rounded-2xl border border-orange-900/10 p-5">
      <p className="text-xs font-bold uppercase text-brandMuted">{label}</p>
      <p className="font-display text-3xl font-extrabold text-brandInk mt-1">{value}</p>
    </div>
  );
}

export const inputClass =
  "w-full px-3.5 py-2.5 rounded-xl border border-orange-900/15 text-sm";
export const labelClass = "block text-xs font-bold uppercase text-brandMuted mb-1";
