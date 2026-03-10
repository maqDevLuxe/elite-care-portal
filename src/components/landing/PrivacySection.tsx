/**
 * Section 12: Absolute Privacy Protocol
 * Emphasizes the extreme privacy measures.
 */
import { Lock, Eye, Server, FileText } from "lucide-react";

const protocols = [
  {
    icon: Lock,
    title: "End-to-End Encryption",
    desc: "All communications and medical records are encrypted using military-grade AES-256 encryption.",
  },
  {
    icon: Eye,
    title: "Anonymous Check-In",
    desc: "Private entrances, discreet scheduling, and pseudonymized records for complete anonymity.",
  },
  {
    icon: Server,
    title: "Air-Gapped Records",
    desc: "Medical records stored on isolated, HIPAA-compliant servers with zero cloud exposure.",
  },
  {
    icon: FileText,
    title: "NDA-Protected Staff",
    desc: "Every team member signs comprehensive non-disclosure agreements, renewed annually.",
  },
];

export default function PrivacySection() {
  return (
    <section id="privacy" className="bg-primary section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-primary-foreground mb-4">
            Absolute Privacy Protocol
          </h2>
          <p className="reveal reveal-delay-2 text-primary-foreground/50">
            Your health information is sacred. Our multi-layered security infrastructure
            ensures it remains absolutely confidential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {protocols.map((p, i) => (
            <div
              key={p.title}
              className={`reveal reveal-delay-${i + 1} p-8 border border-navy-light hover:border-gold/30 transition-all duration-500`}
            >
              <p.icon className="w-8 h-8 text-gold mb-6" strokeWidth={1} />
              <h3 className="font-display text-lg text-primary-foreground mb-3">
                {p.title}
              </h3>
              <p className="text-primary-foreground/50 text-sm leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
