import PageHero from "@/components/PageHero";
import { Heart, Lightbulb, Move, Target, ShieldCheck, Search, Sparkles, Rocket } from "lucide-react";
import aboutImg from "@/assets/about-team.jpg";

const values = [
  { icon: Heart, title: "Empathic and Practical Approach", desc: "We invest time to truly understand your business before we advise. We are advisors, not order-takers. Every solution we deliver is practical, informed, and designed to help you make smarter business decisions." },
  { icon: Lightbulb, title: "Innovative and Creative", desc: "We stay ahead of evolving laws, regulations, and business environments through continuous research, creative thinking, and proactive adaptation — so you are never caught off-guard." },
  { icon: Move, title: "Flexibility", desc: "We tailor our engagement to your needs. Whether you need end-to-end outsourcing or targeted advisory on a specific challenge, we scale our involvement to match exactly what you require." },
  { icon: Target, title: "Dedication", desc: "We are committed to working in your best interests — with the highest level of responsibility, accountability, and diligence in everything we do." },
  { icon: ShieldCheck, title: "Integrity", desc: "We uphold fairness, confidentiality, and respect in every client relationship. Our reputation is built on trust, and we protect it fiercely." },
];

const steps = [
  { icon: Search, num: "01", title: "Understand", desc: "We begin by deeply learning your business, industry, goals, and challenges. No assumptions, no templates — every engagement starts with listening." },
  { icon: Sparkles, num: "02", title: "Strategise", desc: "Our multi-disciplinary team collaborates to design a solution that is technically precise, commercially practical, and aligned with your objectives." },
  { icon: Rocket, num: "03", title: "Execute and Support", desc: "We implement with speed and accuracy, and remain engaged as your ongoing partner — ready to adapt as your business evolves." },
];

const About = () => {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="A decade of building trust through excellence, integrity, and partnership."
      />

      {/* OUR STORY */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="eyebrow">— Our Story</span>
            <h2 className="section-title mt-4">A Decade of Excellence, Built on Trust</h2>
            <div className="accent-bar mt-6" />
            <div className="mt-8 rounded-2xl overflow-hidden shadow-elevated">
              <img src={aboutImg} alt="BRAINS team in a strategy meeting" width={1600} height={1000} loading="lazy" className="w-full h-auto" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5 text-foreground/80 leading-relaxed">
            <p>Established in 2014 as <strong className="text-primary">V S Agarwal and Associates LLP</strong> and rebranded as <strong className="text-primary">BRAINS AND CO LLP</strong>, we are a progressive Chartered Accountancy firm headquartered in Ahmedabad, India, with a branch office in Dubai, UAE.</p>
            <p>From our earliest days, we have been driven by one unwavering vision — to deliver excellence with integrity. Our founding team brought together professionals with deep experience from Big 4 firms and leading MNCs, ensuring that our clients receive institutional-grade expertise combined with the agility and personal attention of a boutique advisory firm.</p>
            <p>Over a decade, BRAINS has grown into a multi-disciplinary practice with six specialist partners covering audit, taxation, compliance, financial advisory, project finance, and international business — all under one roof. We serve clients across 25-plus industries, from fast-growing startups and family-owned businesses to listed companies, multinational corporations, cooperative institutions, and public sector banks.</p>
            <p>At BRAINS, we believe that great advisory goes beyond numbers. It is about understanding your business deeply, aligning with your goals, and delivering solutions that are not just technically sound but genuinely workable.</p>
            <p className="text-primary font-semibold text-lg">We are not your typical service provider. We are your strategic partner — the Brains Behind Your Business Growth.</p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-20 lg:py-24 bg-primary-deep text-white relative overflow-hidden">
        <div className="absolute top-1/2 -right-20 w-96 h-96 rounded-full bg-accent/15 blur-3xl" aria-hidden />
        <div className="container-custom relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="eyebrow text-accent">— Our Mission</span>
            <div className="mt-8 p-10 lg:p-14 rounded-2xl bg-white/5 backdrop-blur border border-white/10">
              <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-snug text-white">
                "To adopt ethical and best corporate practices and align our approach with the vision of our clients — delivering practical and workable business solutions that assist them in achieving their <span className="text-accent">strategic and compliance objectives</span>."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">— Our Values</span>
            <h2 className="section-title mt-4">The Values We Work By</h2>
            <div className="accent-bar mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`bg-card border border-border rounded-xl p-7 card-hover ${i === values.length - 1 && values.length % 3 === 2 ? "lg:col-start-2" : ""}`}
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-5">
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl text-primary mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">— Our Approach</span>
            <h2 className="section-title mt-4">How We Work</h2>
            <div className="accent-bar mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 relative">
            {steps.map((s) => (
              <div key={s.num} className="relative">
                <div className="bg-card border border-border rounded-xl p-8 h-full shadow-card">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center">
                      <s.icon className="w-6 h-6" />
                    </div>
                    <span className="font-display text-5xl text-accent/20 font-bold">{s.num}</span>
                  </div>
                  <h3 className="font-display text-2xl text-primary mb-3">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
