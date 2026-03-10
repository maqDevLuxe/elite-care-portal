/**
 * Section 10: Animated Counters
 * Strictly limited patient capacity metrics.
 */
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const counters = [
  { value: 50, label: "Maximum Patients Per Physician", suffix: "" },
  { value: 12, label: "Board-Certified Physicians", suffix: "" },
  { value: 40, label: "Countries With Partner Clinics", suffix: "+" },
  { value: 99, label: "Patient Retention Rate", suffix: "%" },
];

function Counter({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const { count, ref } = useAnimatedCounter(value, 2200);
  return (
    <div ref={ref} className="reveal text-center p-8 border border-border">
      <div className="font-display text-4xl md:text-5xl text-foreground mb-2">
        {count}<span className="text-gold">{suffix}</span>
      </div>
      <p className="text-muted-foreground text-sm">{label}</p>
    </div>
  );
}

export default function CountersSection() {
  return (
    <section className="bg-background section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-4">
            Strictly Limited Capacity
          </h2>
          <p className="reveal reveal-delay-2 text-muted-foreground max-w-xl mx-auto">
            We intentionally limit our patient roster to ensure every member receives
            extraordinary, unhurried care.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.map((c) => (
            <Counter key={c.label} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
