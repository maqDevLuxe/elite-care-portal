/**
 * Section 9: Full-width Luxury Lifestyle Image
 * A cinematic parallax-style image break.
 */
export default function LifestyleImageSection() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1545239351-ef35f43d514b?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-primary/60" />
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-6">
          <div className="reveal flex justify-center mb-6">
            <div className="divider-gold" />
          </div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-5xl text-primary-foreground mb-4">
            Health Is the Ultimate Luxury
          </h2>
          <p className="reveal reveal-delay-2 text-primary-foreground/60 text-lg max-w-xl mx-auto">
            Invest in the one asset that appreciates with proper care.
          </p>
        </div>
      </div>
    </section>
  );
}
