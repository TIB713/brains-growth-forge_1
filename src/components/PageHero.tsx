import { Link } from "react-router-dom";
import patternImg from "@/assets/pattern-navy.jpg";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

const PageHero = ({ title, subtitle, breadcrumb }: PageHeroProps) => {
  return (
    <section className="relative bg-primary-deep text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center"
        style={{ backgroundImage: `url(${patternImg})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-deep via-primary-deep/95 to-primary-deep/70" aria-hidden />
      <div className="container-custom relative py-20 lg:py-28">
        <nav className="text-xs uppercase tracking-[0.2em] text-white/60 mb-5">
          <Link to="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-accent">{breadcrumb || title}</span>
        </nav>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-8 h-1 w-16 bg-accent rounded-full" />
      </div>
    </section>
  );
};

export default PageHero;
