import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Award, Users, Building2, Briefcase, ShieldCheck, Calculator, Receipt, BookOpen, FileCheck, TrendingUp, Banknote, Globe2, Plane, Sparkles, Lightbulb, HeartHandshake, BadgeCheck, MapPin, Cpu } from "lucide-react";
import heroImg from "@/assets/hero-office.jpg";
import { stats, industries, clients } from "@/lib/site-data";

const serviceCards = [
  { icon: ShieldCheck, title: "Audit and Assurance", desc: "Statutory audits, internal audits, concurrent audits, forensic audits, and bank audits delivered with precision and independence.", slug: "audit-assurance" },
  { icon: Calculator, title: "Direct Taxation", desc: "Income tax compliance, TDS management, transfer pricing, tax optimization, and litigation support up to ITAT level.", slug: "direct-taxation" },
  { icon: Receipt, title: "Indirect Taxation (GST)", desc: "End-to-end GST advisory, return filing, ITC reconciliation, GST audit support, and litigation handling up to tribunal level.", slug: "indirect-taxation-gst" },
  { icon: BookOpen, title: "Bookkeeping and Payroll", desc: "Complete back-office accounting, payroll management, MIS reporting, and financial statement preparation with full confidentiality.", slug: "bookkeeping-payroll" },
  { icon: FileCheck, title: "Corporate Compliance", desc: "ROC filings, company law compliances, statutory registrations, and regulatory advisory for Indian entities.", slug: "tax-due-diligence" },
  { icon: TrendingUp, title: "Advisory and Virtual CFO", desc: "Business due diligence, profitability assessment, Virtual CFO services, MIS and AI-based forecasting, and strategic financial guidance.", slug: "advisory-virtual-cfo" },
  { icon: Banknote, title: "Project Finance and Fund Raising", desc: "Feasibility studies, fund raising from banks and NBFCs, loan syndication, working capital finance, and structured debt solutions.", slug: "project-finance" },
  { icon: Globe2, title: "GIFT City and India Entry", desc: "Full-spectrum advisory for setting up entities in GIFT City IFSC, and end-to-end handholding for foreign companies entering India.", slug: "gift-city" },
];

const whyUs = [
  { icon: Award, title: "Big 4 Pedigree, Boutique Attention", desc: "Our partners bring experience from Deloitte, PwC, EY, and BakerTilly — with the personal attention only an independent firm delivers." },
  { icon: Briefcase, title: "Multi-Disciplinary Expertise", desc: "CA, CS, CMA, and LLB qualified partners covering tax, audit, finance, law, and advisory under one roof." },
  { icon: HeartHandshake, title: "Client-First Philosophy", desc: "We align our ideology with yours. We are advisors, not button-pushers. Every solution we deliver is practical and business-ready." },
  { icon: BadgeCheck, title: "Proven Track Record", desc: "Trusted by large corporates, MNCs, banks, hospitals, and SMEs across 25+ industries over a decade of operations." },
  { icon: MapPin, title: "India and UAE Presence", desc: "Offices in Ahmedabad and Dubai to serve businesses with cross-border, UAE, and GCC advisory requirements." },
  { icon: Cpu, title: "Technology-Forward Practice", desc: "We leverage AI-powered analytics, ERP handholding, and digital tools to deliver faster insights and smarter compliance." },
];

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-primary-deep text-white overflow-hidden">
        <img
          src={heroImg}
          alt="Modern corporate office"
          width={1920}
          height={1080}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary-deep via-primary-deep/95 to-primary/80" aria-hidden />
        <div className="container-custom relative py-24 lg:py-36">
          <div className="max-w-4xl animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 text-xs font-medium tracking-wide mb-6">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Established 2014  •  Ahmedabad  •  Dubai
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight">
              Your Trusted Hub for <span className="text-accent">Assurance</span>, Compliance and Advisory
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed">
              BRAINS AND CO LLP is a progressive Chartered Accountancy firm delivering excellence with integrity — backed by Big 4 experience, powered by a client-first mindset.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-accent text-accent-foreground font-semibold hover:bg-accent-soft transition-all shadow-lg hover:shadow-xl">
                <Calendar className="w-4 h-4" />
                Schedule a Consultation
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 backdrop-blur transition-all">
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-border -mt-px">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {stats.map((s) => (
              <div key={s.label} className="py-10 px-4 text-center">
                <div className="font-display text-4xl lg:text-5xl text-primary">{s.value}</div>
                <div className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="container-custom grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="eyebrow">— Who We Are</span>
            <h2 className="section-title mt-4">Brains Behind Your Business Growth</h2>
            <div className="accent-bar mt-6" />
          </div>
          <div className="lg:col-span-7 space-y-5 text-foreground/80 leading-relaxed">
            <p>
              Established in 2014, BRAINS AND CO LLP is a progressive Chartered Accountancy firm driven by a vision to deliver excellence with integrity. Led by experts with deep experience from Big 4 firms including <strong className="text-primary">Deloitte, PwC, Ernst and Young, and BakerTilly</strong>, and leading MNCs, we bring institutional-grade expertise to every client engagement.
            </p>
            <p>
              At BRAINS, we believe in building enduring partnerships through trust, transparency, and a deep understanding of your business needs. Our collaborative approach and commitment to quality enable us to deliver solutions that help businesses achieve their strategic, compliance, and growth objectives.
            </p>
            <p className="text-primary font-semibold">
              We are not just a service provider — we are the Brains Behind Your Business Growth.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 mt-3 text-accent font-semibold hover:gap-3 transition-all">
              Learn More About Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">— Our Core Services</span>
            <h2 className="section-title mt-4">Solutions Tailored to Your Business</h2>
            <div className="accent-bar mx-auto mt-5" />
            <p className="mt-5 text-muted-foreground">
              Comprehensive financial, tax, and advisory solutions tailored to your business
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceCards.map((s) => (
              <Link
                key={s.slug}
                to={`/services#${s.slug}`}
                className="service-card-accent card-hover group bg-card border border-border rounded-xl p-6 flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/5 text-primary flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg text-primary leading-snug mb-2.5">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-wider">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 lg:py-28 bg-mint">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">— Why Us</span>
            <h2 className="section-title mt-4">Why Businesses Trust BRAINS</h2>
            <div className="accent-bar mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((f) => (
              <div key={f.title} className="bg-card border-l-4 border-accent rounded-r-xl p-7 shadow-card hover:shadow-elevated transition-shadow">
                <div className="w-11 h-11 rounded-md bg-primary text-white flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">— Industries</span>
            <h2 className="section-title mt-4">Industries We Serve</h2>
            <div className="accent-bar mx-auto mt-5" />
            <p className="mt-5 text-muted-foreground">Deep domain experience across diverse sectors</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {industries.map((ind) => (
              <span key={ind} className="px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-accent hover:text-accent transition-colors cursor-default">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">— Clients</span>
            <h2 className="section-title mt-4">Trusted by Industry Leaders</h2>
            <div className="accent-bar mx-auto mt-5" />
            <p className="mt-5 text-muted-foreground">A portfolio that spans listed companies, MNCs, banks, and fast-growing businesses</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {clients.slice(0, 18).map((c) => (
              <div key={c.name} className="bg-card border border-border rounded-lg p-3 text-center hover:shadow-card hover:-translate-y-0.5 transition-all flex flex-col items-center justify-center aspect-square">
                <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="max-h-12 max-w-full w-auto object-contain mb-2" />
                <span className="text-[10px] sm:text-xs font-semibold text-primary leading-tight line-clamp-2">{c.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/clients" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all">
              View Full Client Roster <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-primary-deep text-white relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl" aria-hidden />
        <div className="container-custom relative text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Ready to Partner with the Brains Behind Your Growth?
          </h2>
          <p className="mt-5 text-white/75 text-lg leading-relaxed">
            Whether you are a startup finding your footing, an SME scaling operations, or a large enterprise navigating complex compliance — we have the expertise to guide you forward.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-accent text-accent-foreground font-semibold hover:bg-accent-soft transition-colors">
              Schedule a Consultation
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-white/25 bg-white/5 text-white font-semibold hover:bg-white/15 transition-colors">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
