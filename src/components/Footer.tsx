import { Link } from "react-router-dom";

interface FooterProps {
  variant?: "default" | "echelon";
}

export function Footer({ variant = "default" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  if (variant === "echelon") {
    return (
      <footer className="border-t border-separator mt-auto">
        {/* Main Footer Content */}
        <div className="container-wide py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {/* Adresa */}
            <div className="space-y-3">
              <p className="text-label">Adresa</p>
              <div className="text-sm text-foreground space-y-1">
                <p>Pod Všemi svatými 204/1</p>
                <p>301 00 Plzeň</p>
              </div>
            </div>

            {/* Menu */}
            <div className="space-y-3">
              <p className="text-label">Menu</p>
              <div className="text-sm space-y-1">
                <Link to="/portfolio" className="block text-foreground hover:text-accent transition-colors">Portfolio</Link>
                <Link to="/o-nas" className="block text-foreground hover:text-accent transition-colors">O nás</Link>
                <Link to="/kontakt" className="block text-foreground hover:text-accent transition-colors">Kontakt</Link>
              </div>
            </div>

            {/* Kontakt */}
            <div className="space-y-3">
              <p className="text-label">Kontakt</p>
              <div className="text-sm text-foreground space-y-1">
                <a href="mailto:ba6.4rt@seznam.cz" className="block hover:text-accent transition-colors">
                  ba6.4rt@seznam.cz
                </a>
                <a href="tel:+420603822911" className="block hover:text-accent transition-colors">
                  603 822 911
                </a>
              </div>
            </div>

            {/* Právní */}
            <div className="space-y-3">
              <p className="text-label">Právní</p>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>© {currentYear} Všechna práva vyhrazena</p>
              </div>
            </div>
          </div>
        </div>

        {/* Large Scrolling Text */}
        <div className="border-t border-separator overflow-hidden py-6 md:py-8">
          <div className="flex whitespace-nowrap animate-marquee">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold text-foreground mx-12"
              >
                @ALLSAINTSTATTOO
              </span>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  // Default footer
  return (
    <footer className="border-t border-separator">
      <div className="container-wide py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Left */}
          <div className="space-y-4">
            <p className="font-display text-xl font-semibold">All Saints Tattoo Salon</p>
            <p className="text-muted-foreground text-sm">
              Tetovací studio Plzeň
            </p>
          </div>

          {/* Center */}
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/portfolio" className="hover-highlight">Portfolio</Link>
            <Link to="/o-nas" className="hover-highlight">O nás</Link>
            <Link to="/kontakt" className="hover-highlight">Kontakt</Link>
          </div>

          {/* Right */}
          <div className="text-sm text-muted-foreground">
            <p>© {currentYear} All Saints Tattoo Salon</p>
            <p className="mt-1">Plzeň, Česká republika</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
