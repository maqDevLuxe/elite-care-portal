/**
 * Section 2: Hero
 * Premium full-screen hero with doctor-patient interaction imagery.
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60" />

      <div className="container relative z-10 mx-auto px-6 py-32">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="reveal flex items-center gap-4 mb-8">
            <div className="divider-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">
              By Invitation Only
            </span>
          </div>

          {/* Headline */}
          <h1 className="reveal reveal-delay-1 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground leading-[1.1] mb-8">
            Medicine Without
            <br />
            <span className="text-gold">Compromise</span>
          </h1>

          {/* Subheading */}
          <p className="reveal reveal-delay-2 text-primary-foreground/60 text-lg md:text-xl leading-relaxed max-w-xl mb-12 font-light">
            An unparalleled standard of private healthcare for those who demand absolute
            excellence. Limited to 50 patients per physician.
          </p>

          {/* CTA Buttons */}
          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href="#apply"
              className="inline-block bg-gold text-primary px-10 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300 text-center"
            >
              Request Membership
            </a>
            <a
              href="#services"
              className="inline-block border border-primary-foreground/20 text-primary-foreground px-10 py-4 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300 text-center"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/30">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary-foreground/30 to-transparent" />
      </div>
    </section>
  );
}
