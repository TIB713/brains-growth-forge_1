import PageHero from "@/components/PageHero";
import { team } from "@/lib/site-data";
import { Mail } from "lucide-react";

const Team = () => {
  return (
    <>
      <PageHero
        title="Meet Our Leadership"
        subtitle="Six specialist partners. One integrated firm. Decades of Big 4, MNC, and independent practice experience."
        breadcrumb="Our Team"
      />

      <section className="py-20 lg:py-24 bg-surface">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {team.map((m) => (
              <article key={m.name} className="bg-card border border-border rounded-2xl p-7 lg:p-8 card-hover">
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0">
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.name}
                        loading="lazy"
                        className="w-24 h-24 rounded-full object-cover ring-4 ring-accent/15 bg-secondary"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center font-display text-2xl font-bold ring-4 ring-accent/15">
                        {m.initials}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl text-primary leading-tight">{m.name}</h3>
                    <p className="text-sm font-semibold text-accent mt-1">{m.role}</p>
                    <p className="text-xs text-muted-foreground mt-1.5 uppercase tracking-wider">{m.quals}</p>
                  </div>
                </div>
                <div className="my-5 h-px bg-border" />
                <p className="text-sm text-foreground/75 leading-relaxed">{m.bio}</p>
                {m.email && (
                  <a href={`mailto:${m.email}`} className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-primary hover:text-accent transition-colors">
                    <Mail className="w-4 h-4" />
                    {m.email}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Team;
