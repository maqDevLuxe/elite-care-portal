/**
 * Section 13: VIP Patient Testimonials (Anonymous)
 * Anonymous quotes from high-profile patients.
 */
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "The level of attention and precision I receive is unlike anything I've experienced in 30 years of private healthcare. My physician knows every detail of my health history.",
    attribution: "CEO, Fortune 100 Technology Company",
  },
  {
    quote:
      "After my executive health assessment revealed early markers that three previous physicians missed, I credit Élara with quite literally saving my life.",
    attribution: "Managing Partner, Global Private Equity Firm",
  },
  {
    quote:
      "The privacy protocols alone are worth the membership. For someone in my position, discretion is non-negotiable. Élara understands that implicitly.",
    attribution: "Senior Government Official",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-4">
            Patient Testimonials
          </h2>
          <p className="reveal reveal-delay-2 text-muted-foreground">
            Anonymous reflections from our distinguished members.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} p-8 border border-border relative`}
            >
              <Quote className="w-8 h-8 text-gold/30 mb-6" strokeWidth={1} />
              <p className="text-foreground/80 text-sm leading-relaxed italic mb-6">
                "{t.quote}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="text-muted-foreground text-xs tracking-wide">
                  — {t.attribution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
