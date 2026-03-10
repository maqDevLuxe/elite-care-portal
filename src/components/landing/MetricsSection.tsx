/**
 * Section 6: Health Optimization Metrics (Dark bg)
 * Key performance metrics on a dark navy background.
 */
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

const metrics = [
  { value: 98, suffix: "%", label: "Patient Satisfaction Rate" },
  { value: 45, suffix: "min", label: "Average Consultation Time" },
  { value: 4, suffix: "hrs", label: "Maximum Response Time" },
  { value: 50, suffix: "", label: "Maximum Patients per Physician" },
];

function MetricItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useAnimatedCounter(value, 2000);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl md:text-6xl text-gold mb-3">
        {count}
        <span className="text-3xl">{suffix}</span>
      </div>
      <p className="text-primary-foreground/50 text-sm tracking-wide">{label}</p>
    </div>
  );
}

export default function MetricsSection() {
  return (
    <section id="metrics" className="bg-primary section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-primary-foreground mb-4">
            Health Optimization Metrics
          </h2>
          <p className="reveal reveal-delay-2 text-primary-foreground/50 max-w-xl mx-auto">
            Our commitment to excellence, measured and transparent.
          </p>
        </div>

        <div className="reveal reveal-delay-3 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {metrics.map((m) => (
            <MetricItem key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
}
