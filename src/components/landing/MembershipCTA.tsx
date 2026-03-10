/**
 * Section 14: Apply for Membership CTA & Footer
 * Application form and elegant footer.
 */
import { ArrowRight } from "lucide-react";

export default function MembershipCTA() {
  return (
    <>
      {/* CTA Section */}
      <section id="apply" className="bg-primary section-padding">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="reveal flex justify-center mb-6">
              <div className="divider-gold" />
            </div>
            <h2 className="reveal reveal-delay-1 font-display text-3xl md:text-5xl text-primary-foreground mb-6">
              Apply for Membership
            </h2>
            <p className="reveal reveal-delay-2 text-primary-foreground/50 leading-relaxed mb-12">
              Membership is by application only and subject to availability. We
              maintain a strictly limited patient roster to ensure the highest standard
              of personalized care.
            </p>

            {/* Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="reveal reveal-delay-3 space-y-4 max-w-md mx-auto"
            >
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-transparent border border-navy-light text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-transparent border border-navy-light text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full bg-transparent border border-navy-light text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 text-sm focus:outline-none focus:border-gold transition-colors"
              />
              <select className="w-full bg-transparent border border-navy-light text-primary-foreground/30 px-5 py-4 text-sm focus:outline-none focus:border-gold transition-colors appearance-none">
                <option value="" className="text-foreground">
                  Preferred Contact Method
                </option>
                <option value="phone" className="text-foreground">Phone</option>
                <option value="email" className="text-foreground">Email</option>
                <option value="video" className="text-foreground">Video Call</option>
              </select>
              <button
                type="submit"
                className="w-full bg-gold text-primary px-8 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                Submit Application
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-primary-foreground/30 text-xs mt-4">
                All applications are reviewed within 48 hours. Your information is
                protected under our Privacy Protocol.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-dark py-16 border-t border-navy-light">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 border border-gold rounded-full flex items-center justify-center">
                  <span className="text-gold font-display text-sm font-bold">E</span>
                </div>
                <span className="font-display text-lg tracking-widest text-primary-foreground uppercase">
                  Élara Health
                </span>
              </div>
              <p className="text-primary-foreground/40 text-sm leading-relaxed">
                The pinnacle of private healthcare. By invitation only.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-primary-foreground text-xs tracking-[0.2em] uppercase mb-4">
                Services
              </h4>
              <div className="space-y-2">
                {[
                  "Executive Health",
                  "Longevity Medicine",
                  "Cardiovascular",
                  "Cognitive Performance",
                ].map((s) => (
                  <a
                    key={s}
                    href="#services"
                    className="block text-primary-foreground/40 text-sm hover:text-gold transition-colors"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-primary-foreground text-xs tracking-[0.2em] uppercase mb-4">
                Contact
              </h4>
              <div className="space-y-2 text-primary-foreground/40 text-sm">
                <p>New York · London · Dubai · Singapore</p>
                <p>inquiries@elarahealth.com</p>
                <p>+1 (212) 555-0199</p>
              </div>
            </div>
          </div>

          <div className="border-t border-navy-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/30 text-xs">
              © 2026 Élara Health. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Privacy Policy", "Terms of Service", "HIPAA Compliance"].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-primary-foreground/30 text-xs hover:text-gold transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
