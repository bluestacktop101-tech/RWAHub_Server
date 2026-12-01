import { FlaskConical } from "lucide-react";

export default function DemoEnvironmentBanner() {
  return (
    <div
      role="status"
      className="flex items-start gap-3 border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950 mb-8"
    >
      <FlaskConical className="h-5 w-5 shrink-0 text-sky-800" aria-hidden />
      <div>
        <p className="font-semibold text-sky-950">Demonstration application interface</p>
        <p className="mt-1 text-sky-900 leading-relaxed">
          Balances, transactions, and investments shown here are simulated or empty. Production account data is not
          mixed with demonstration views.
        </p>
      </div>
    </div>
  );
}