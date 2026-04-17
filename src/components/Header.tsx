import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { navServices } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const mainNav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services", hasDropdown: true },
  { label: "Our Team", to: "/team" },
  { label: "Clients", to: "/clients" },
  { label: "Contact Us", to: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/95 backdrop-blur shadow-header" : "bg-background"
      )}
    >
      <div className="container-custom flex items-center justify-between h-20">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {mainNav.map((item) => (
            <div key={item.to} className="relative group">
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "inline-flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-accent"
                      : "text-foreground/80 hover:text-primary"
                  )
                }
              >
                {item.label}
                {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5" />}
              </NavLink>
              {item.hasDropdown && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 z-50">
                  <div className="w-72 bg-background border border-border rounded-xl shadow-elevated overflow-hidden">
                    <div className="p-2">
                      {navServices.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services#${s.slug}`}
                          className="block px-3 py-2.5 text-sm rounded-md text-foreground/80 hover:bg-secondary hover:text-primary transition-colors"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center px-5 py-2.5 rounded-md bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent-soft transition-colors shadow-sm"
          >
            Schedule Consultation
          </Link>
        </div>

        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-custom py-4 space-y-1">
            {mainNav.map((item) =>
              item.hasDropdown ? (
                <div key={item.to}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-foreground/80"
                  >
                    {item.label}
                    <ChevronDown className={cn("w-4 h-4 transition-transform", mobileServicesOpen && "rotate-180")} />
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-4 space-y-1 border-l-2 border-accent ml-3">
                      {navServices.map((s) => (
                        <Link
                          key={s.slug}
                          to={`/services#${s.slug}`}
                          className="block px-3 py-2 text-sm text-muted-foreground hover:text-primary"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "block px-3 py-2.5 text-sm font-medium rounded-md",
                      isActive ? "text-accent bg-secondary" : "text-foreground/80"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <Link
              to="/contact"
              className="block mt-3 text-center px-5 py-3 rounded-md bg-accent text-accent-foreground text-sm font-semibold"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
