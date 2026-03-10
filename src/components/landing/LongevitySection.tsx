/**
 * Section 11: Longevity & Health Insights
 * Articles / blog-style teasers.
 */
const insights = [
  {
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=600&q=80",
    category: "Longevity",
    title: "The Science of Biological Age Reversal",
    excerpt:
      "How advanced biomarker analysis and targeted interventions can turn back your biological clock.",
  },
  {
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80",
    category: "Cardiovascular",
    title: "Beyond Cholesterol: Advanced Cardiac Risk",
    excerpt:
      "Why standard lipid panels miss 50% of cardiac risk factors and what elite screening reveals.",
  },
  {
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    category: "Performance",
    title: "Executive Performance Optimization",
    excerpt:
      "Evidence-based strategies used by Fortune 500 leaders to maintain peak cognitive and physical performance.",
  },
];

export default function LongevitySection() {
  return (
    <section className="bg-secondary section-padding">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-4xl text-foreground mb-4">
            Longevity & Health Insights
          </h2>
          <p className="reveal reveal-delay-2 text-muted-foreground">
            Curated knowledge from the forefront of preventive and longevity medicine.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((item, i) => (
            <article
              key={item.title}
              className={`reveal reveal-delay-${i + 1} group cursor-pointer`}
            >
              <div className="overflow-hidden mb-5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <span className="text-gold text-xs tracking-[0.2em] uppercase">
                {item.category}
              </span>
              <h3 className="font-display text-lg text-foreground mt-2 mb-2 group-hover:text-gold transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
