import { useState } from "react";
import { z } from "zod";
import PageHero from "@/components/PageHero";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/site-data";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Full name is required").max(100),
  company: z.string().trim().max(150).optional(),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(30).optional(),
  service: z.string().max(100).optional(),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000),
});

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      company: String(fd.get("company") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      service: String(fd.get("service") || ""),
      message: String(fd.get("message") || ""),
    };
    const result = contactSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };

  const inputCls = "w-full px-4 py-3 bg-background border-2 border-input rounded-md text-sm focus:outline-none focus:border-primary transition-colors";

  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="We would love to hear from you. Reach out to schedule a consultation or simply ask us a question."
        breadcrumb="Contact"
      />

      {/* OFFICES */}
      <section className="py-20 lg:py-24 bg-surface">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Ahmedabad */}
            <div className="bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-card relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-md bg-primary text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="eyebrow">— Head Office</span>
                  <h3 className="font-display text-2xl text-primary">Ahmedabad, India</h3>
                </div>
              </div>
              <ul className="space-y-4 text-sm text-foreground/80">
                <li className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><span>517, East Wing, Stratum at Venus Grounds, Near Nehrunagar BRTS, Satellite, Ahmedabad — 380 015</span></li>
                <li className="flex gap-3"><Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><span>+91 80003 53022 <br /> +91 9512551980</span></li>
                <li className="flex gap-3"><Mail className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><div className="flex flex-col"><a href="mailto:shikha@brainsco.co" className="hover:text-accent">shikha@brainsco.co</a><a href="mailto:vikash@brainsco.co" className="hover:text-accent">vikash@brainsco.co</a></div></li>
              </ul>
            </div>

            {/* Dubai */}
            <div className="bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-card relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-md bg-primary text-white flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="eyebrow">— International</span>
                  <h3 className="font-display text-2xl text-primary">Dubai, UAE</h3>
                </div>
              </div>
              <ul className="space-y-4 text-sm text-foreground/80">
                <li className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><span>2702, MBK Tower, 346 Business Bay, Dubai, UAE</span></li>
                <li className="flex gap-3"><Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><span>+971 54 306 4166</span></li>
                <li className="flex gap-3"><Mail className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" /><a href="mailto:info@brainsco.co" className="hover:text-accent">info@brainsco.co</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="py-20 lg:py-24 bg-background">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <span className="eyebrow">— Send a Message</span>
            <h2 className="section-title mt-4">Let's Start a Conversation</h2>
            <div className="accent-bar mx-auto mt-5" />
          </div>

          {submitted ? (
            <div className="bg-card border-2 border-accent/40 rounded-2xl p-10 text-center">
              <CheckCircle2 className="w-14 h-14 text-accent mx-auto mb-4" />
              <h3 className="font-display text-2xl text-primary mb-2">Message received</h3>
              <p className="text-muted-foreground">Thank you. A partner from our team will contact you within 24 hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 text-accent font-semibold text-sm">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-card space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Full Name <span className="text-accent">*</span></label>
                  <input name="name" type="text" maxLength={100} required className={inputCls} />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Company Name</label>
                  <input name="company" type="text" maxLength={150} className={inputCls} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Email Address <span className="text-accent">*</span></label>
                  <input name="email" type="email" maxLength={255} required className={inputCls} />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Phone Number</label>
                  <input name="phone" type="tel" maxLength={30} className={inputCls} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Service of Interest</label>
                <select name="service" className={inputCls + " bg-background"}>
                  <option value="">Select a service…</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Message <span className="text-accent">*</span></label>
                <textarea name="message" rows={5} maxLength={2000} required className={inputCls + " resize-none"} placeholder="Tell us briefly about your requirement…" />
                {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-accent text-accent-foreground font-semibold hover:bg-accent-soft transition-colors">
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-primary-deep text-white text-center">
        <div className="container-custom">
          <h3 className="font-display text-2xl lg:text-3xl">BRAINS AND CO LLP — <span className="text-accent">Brains Behind Your Business Growth</span></h3>
          <p className="mt-3 text-white/75 text-sm">Ahmedabad  •  Dubai  •  Serving clients across India and internationally</p>
        </div>
      </section>
    </>
  );
};

export default Contact;
