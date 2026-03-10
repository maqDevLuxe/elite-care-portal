/**
 * Section 3: Medical Board Affiliations
 * Logos/names of prestigious medical affiliations.
 */
const affiliations = [
  "American Board of Internal Medicine",
  "Mayo Clinic Alumni",
  "Johns Hopkins Medicine",
  "Cleveland Clinic",
  "Harvard Medical School",
  "Stanford Health Care",
];

export default function AffiliationsSection() {
  return (
    <section className="bg-secondary section-padding border-b border-border">
      <div className="container mx-auto px-6">
        <p className="reveal text-center text-muted-foreground text-xs tracking-[0.3em] uppercase mb-12">
          Our Physicians' Affiliations
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {affiliations.map((name, i) => (
            <div
              key={name}
              className={`reveal reveal-delay-${(i % 5) + 1} text-center`}
            >
              <span className="font-display text-sm text-foreground/50 leading-tight block">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
