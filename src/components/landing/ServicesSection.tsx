/**
 * Section 4: Concierge Services (Cards)
 * Elegant service cards with icons.
 */
import { Heart, Shield, Clock, Activity, Brain, Stethoscope } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Executive Health Assessments",
    description:
      "Comprehensive, multi-day diagnostic evaluations using advanced imaging, genomics, and biomarker analysis.",
  },
  {
    icon: Clock,
    title: "Same-Day Appointments",
    description:
      "Guaranteed same-day or next-day access to your dedicated physician. No waiting rooms, ever.",
  },
  {
    icon: Heart,
    title: "Cardiovascular Optimization",
    description:
      "Advanced cardiac screening with coronary calcium scoring, stress echocardiography, and lipid genomics.",
  },
  {
    icon: Brain,
    title: "Cognitive Performance",
    description:
      "Neurocognitive assessments, brain MRI protocols, and personalized nootropic strategies for peak mental clarity.",
  },
  {
    icon: Activity,
    title: "Longevity Medicine",
    description:
      "Evidence-based age management through telomere analysis, hormone optimization, and cellular regeneration.",
  },
  {
    icon: Shield,
    title: "Global Medical Coordination",
    description:
      "Seamless care across borders with our network of elite specialists in 40+ countries.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background section-padding">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-4">
            Concierge Services
          </h2>
          <p className="reveal reveal-delay-2 text-muted-foreground leading-relaxed">
            Every aspect of your health, meticulously managed by a dedicated team of
            world-class physicians.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${(i % 5) + 1} group p-8 border border-border bg-card hover:border-gold/30 transition-all duration-500 hover:shadow-lg`}
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <service.icon className="w-6 h-6 text-gold mb-6" strokeWidth={1.5} />
              <h3 className="font-display text-lg text-card-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
