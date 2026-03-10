/**
 * Section 8: Personalized Care Plans
 * Highlights the bespoke nature of care plans.
 */
import { CheckCircle } from "lucide-react";

const features = [
  "Comprehensive genomic profiling and risk assessment",
  "Personalized nutrition plans based on metabolic testing",
  "Custom fitness protocols designed with sports medicine specialists",
  "Quarterly executive health reviews with trend analysis",
  "Dedicated care coordinator for appointment and referral management",
  "Preventive screening schedules tailored to your risk profile",
];

export default function CarePlansSection() {
  return (
    <section className="bg-secondary section-padding">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="reveal order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80"
              alt="Personalized medical consultation"
              className="w-full h-[500px] object-cover"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="reveal flex items-center gap-4 mb-6">
              <div className="divider-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                Bespoke
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-6">
              Personalized Care Plans
            </h2>
            <p className="reveal reveal-delay-2 text-muted-foreground leading-relaxed mb-8">
              No two patients are alike. Every care plan is meticulously crafted using
              advanced diagnostics, genetic insights, and your personal health goals.
            </p>

            <div className="space-y-4">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className={`reveal reveal-delay-${(i % 5) + 1} flex items-start gap-3`}
                >
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-foreground/80 text-sm">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
