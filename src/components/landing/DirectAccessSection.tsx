/**
 * Section 5: 24/7 Direct Access Protocol
 * Emphasizes the direct physician access.
 */
import { Phone, MessageCircle, Video, Globe } from "lucide-react";

const channels = [
  { icon: Phone, label: "Direct Phone Line", desc: "Your physician's private number" },
  { icon: MessageCircle, label: "Encrypted Messaging", desc: "HIPAA-compliant, real-time" },
  { icon: Video, label: "Telemedicine", desc: "HD video consultations, anytime" },
  { icon: Globe, label: "Global Coverage", desc: "Access across all time zones" },
];

export default function DirectAccessSection() {
  return (
    <section className="bg-secondary section-padding">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Content */}
          <div>
            <div className="reveal flex items-center gap-4 mb-6">
              <div className="divider-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                Always Available
              </span>
            </div>
            <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-6">
              24/7 Direct Access Protocol
            </h2>
            <p className="reveal reveal-delay-2 text-muted-foreground leading-relaxed mb-10">
              Your dedicated physician is never more than a phone call away. No call
              centers, no gatekeepers, no delays. Direct access to the physician who
              knows your complete medical history.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {channels.map((ch, i) => (
                <div
                  key={ch.label}
                  className={`reveal reveal-delay-${i + 1} flex items-start gap-4`}
                >
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <ch.icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{ch.label}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{ch.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image */}
          <div className="reveal reveal-delay-2">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80"
              alt="Doctor providing private consultation"
              className="w-full h-[480px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
