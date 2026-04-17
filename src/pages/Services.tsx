import PageHero from "@/components/PageHero";
import { services } from "@/lib/site-data";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

const Services = () => {
  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive, integrated financial and advisory solutions for every stage of your business journey."
      />

      {/* QUICK NAV */}
      <section className="py-10 bg-surface border-b border-border sticky top-20 z-30 backdrop-blur bg-surface/95">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="px-4 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-foreground/70 hover:border-accent hover:text-accent transition-colors">
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE SECTIONS */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container-custom space-y-16 lg:space-y-24">
          {services.map((s, idx) => (
            <article
              key={s.slug}
              id={s.slug}
              className="scroll-mt-40 grid lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-44">
                  <span className="eyebrow">— Service {String(idx + 1).padStart(2, "0")}</span>
                  <h2 className="font-display text-3xl lg:text-4xl text-primary mt-3 leading-tight">
                    {s.title}
                  </h2>
                  <div className="accent-bar mt-5" />
                  <p className="mt-6 text-muted-foreground leading-relaxed">{s.intro}</p>
                  <Link to="/contact" className="inline-flex items-center gap-2 mt-6 text-accent font-semibold hover:gap-3 transition-all">
                    Discuss Your Needs <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-8">
                {"items" in s && s.items && (
                  <div className="bg-card border border-border rounded-2xl p-7 lg:p-9 shadow-card">
                    <ul className="space-y-3.5">
                      {s.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm sm:text-[15px] text-foreground/85 leading-relaxed">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {"groups" in s && s.groups && (
                  <div className="space-y-5">
                    {s.groups.map((g) => (
                      <div key={g.heading} className="bg-card border border-border rounded-2xl p-7 lg:p-9 shadow-card">
                        <h3 className="font-display text-xl text-primary mb-5 pb-3 border-b border-border">
                          {g.heading}
                        </h3>
                        <ul className="space-y-3.5">
                          {g.items.map((item) => (
                            <li key={item} className="flex gap-3 text-sm sm:text-[15px] text-foreground/85 leading-relaxed">
                              <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-deep text-white">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl lg:text-4xl">Have a specific requirement in mind?</h2>
          <p className="mt-4 text-white/75">Our partners will personally review your needs and propose a tailored engagement.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-md bg-accent text-accent-foreground font-semibold hover:bg-accent-soft transition-colors">
            Schedule a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
