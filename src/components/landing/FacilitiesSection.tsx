/**
 * Section 7: Private Clinic Facilities
 * Showcasing the luxurious clinic environment.
 */
const facilities = [
  {
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    title: "Private Consultation Suites",
    desc: "Sound-proofed, elegantly appointed rooms designed for absolute comfort and confidentiality.",
  },
  {
    image: "https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=600&q=80",
    title: "Advanced Diagnostics Lab",
    desc: "On-site MRI, CT, ultrasound, and comprehensive blood analysis with same-day results.",
  },
  {
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    title: "Recovery & Wellness Lounge",
    desc: "IV therapy, recovery protocols, and post-procedure monitoring in a five-star setting.",
  },
];

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-background section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-4">
            Private Clinic Facilities
          </h2>
          <p className="reveal reveal-delay-2 text-muted-foreground">
            World-class medical technology within an environment of uncompromising luxury.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {facilities.map((f, i) => (
            <div key={f.title} className={`reveal reveal-delay-${i + 1} group`}>
              <div className="overflow-hidden mb-5">
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <h3 className="font-display text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
