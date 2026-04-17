import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "light" | "dark";
}

const Logo = ({ variant = "dark" }: LogoProps) => {
  return (
    <Link to="/" className="flex items-center" aria-label="BRAINS AND CO LLP — Home">
      <img
        src="/assets/logo/your-full-logo.png" // 👈 replace with your actual logo file
        alt="BRAINS AND CO LLP"
        className="h-12 w-auto transition-transform hover:scale-105"
      />
    </Link>
  );
};

export default Logo;
