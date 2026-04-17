import PageHero from "@/components/PageHero";
import { clients, industries } from "@/lib/site-data";


const Clients = () => {
  return (
    <>
      <PageHero
        title="Clients and Industries"
        subtitle="A decade of trust across India's most dynamic sectors."
        breadcrumb="Clients"
      />

      <section className="py-20 lg:py-24 bg-background">
        <div className="container-custom max-w-4xl">
          <p className="text-lg text-foreground/80 leading-relaxed">
            Since 2014, BRAINS AND CO LLP has built an enviable portfolio of clients spanning <strong className="text-primary">listed companies, multinational corporations, cooperative institutions, public sector banks, healthcare groups, textiles conglomerates, and fast-growing SMEs</strong>. Our clients trust us not just for compliance — but as long-term strategic partners.
          </p>
        </div>
      </section>

      {/* CLIENT GRID */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="eyebrow">— Our Major Clients</span>
            <h2 className="section-title mt-4">Trusted by Leading Names</h2>
            <div className="accent-bar mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {clients.map((c) => (
              <div
                key={c.name}
                className="bg-card border border-border rounded-xl p-5 flex flex-col items-center justify-center text-center aspect-square shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all"
              >
                <div className="flex-1 w-full flex items-center justify-center mb-3">
                  <img
                    src={c.logo}
                    alt={`${c.name} logo`}
                    loading="lazy"
                    className="max-h-16 max-w-full w-auto object-contain"
                  />
                </div>
                <span className="text-xs font-semibold text-primary leading-tight line-clamp-2">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">— Industries</span>
            <h2 className="section-title mt-4">Industries We Serve</h2>
            <div className="accent-bar mx-auto mt-5" />
            <p className="mt-5 text-muted-foreground">Deep domain understanding across 25-plus sectors</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {industries.map((ind) => (
              <div key={ind} className="bg-card border-l-4 border-accent rounded-r-lg pl-4 pr-3 py-4 text-sm font-medium text-primary shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all">
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Clients;
