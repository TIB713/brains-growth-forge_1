import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "light" | "dark";
}

const Logo = ({ variant = "dark" }: LogoProps) => {
  const isLight = variant === "light";
  return (
    <Link to="/" className="flex items-center gap-3 group" aria-label="BRAINS AND CO LLP — Home">
      <img
        src="/assets/logo/CAIndia.png"
        alt="BRAINS AND CO LLP — Chartered Accountants"
        className="h-12 w-auto transition-transform group-hover:scale-105"
      />
      <div className="hidden sm:flex flex-col leading-tight">
        <span className={`font-display font-bold text-base lg:text-lg tracking-tight ${isLight ? "text-white" : "text-primary"}`}>
          BRAINS <span className="text-accent">&amp;</span> CO
        </span>
        <span className={`text-[10px] uppercase tracking-[0.18em] ${isLight ? "text-white/70" : "text-muted-foreground"}`}>
          Chartered Accountants
        </span>
      </div>
    </Link>
  );
};

export default Logo;
