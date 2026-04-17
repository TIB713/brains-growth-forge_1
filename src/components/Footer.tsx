import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import Logo from "./Logo";
import { navServices } from "@/lib/site-data";

const Footer = () => {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Logo variant="light" />
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/75">
              BRAINS AND CO LLP is a progressive Chartered Accountancy firm delivering excellence with integrity since 2014. Your trusted hub for Assurance, Compliance, and Advisory.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Services", to: "/services" },
                { label: "Our Team", to: "/team" },
                { label: "Clients", to: "/clients" },
                { label: "Contact Us", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-primary-foreground/75 hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-5">Services</h4>
            <ul className="space-y-2.5 text-sm">
              {navServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services#${s.slug}`} className="text-primary-foreground/75 hover:text-accent transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-white mb-5">Head Office</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>517, East Wing, Stratum at Venus Grounds, Near Nehrunagar BRTS, Satellite, Ahmedabad — 380 015</span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>+91 80003 53022<br />+91 9512551980</span>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <a href="mailto:info@brainsco.co" className="hover:text-accent">info@brainsco.co</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-primary-foreground/60">
          <p>© 2025 BRAINS AND CO LLP. All rights reserved.</p>
          <p>Chartered Accountants  •  Ahmedabad, India  •  Dubai, UAE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
