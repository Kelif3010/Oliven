import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinks = [
    { to: "/", label: t('nav.home') },
    { to: "/unsere-geschichte", label: t('nav.story') },
    { to: "/olivenoel-essig", label: t('nav.oliveOil') },
    { to: "/weine", label: t('nav.wines') },
    { to: "/spirituosen", label: t('nav.spirits') },
    { to: "/gewuerze", label: t('nav.spices') },
    { to: "/geschenksets", label: t('nav.gifts') },
    { to: "/kontakt", label: t('nav.contact') },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg = scrolled || !isHome
    ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border"
    : "bg-transparent";

  const textColor = scrolled || !isHome ? "text-foreground" : "text-cream";
  const logoColor = scrolled || !isHome ? "text-primary" : "text-cream";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className={`font-serif text-xl lg:text-2xl font-bold tracking-wide transition-colors ${logoColor}`}>
            S&G <span className="font-normal italic">Italia Gourmet</span>
          </Link>

          {/* Desktop Nav & Language Switcher */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-primary/10 ${
                  location.pathname === link.to
                    ? scrolled || !isHome ? "text-primary font-semibold" : "text-cream font-semibold"
                    : textColor + " hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2">
              <LanguageSwitcher />
            </div>
          </div>
          
          {/* Mobile Menu Trigger & Language Switcher */}
          <div className="flex items-center lg:hidden">
            <LanguageSwitcher />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={textColor}>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card">
                <div className="flex flex-col gap-1 mt-8">
                  <p className="font-serif text-xl font-bold text-primary mb-4 px-3">
                    S&G <span className="font-normal italic">Italia Gourmet</span>
                  </p>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={`px-3 py-3 text-base font-medium rounded-md transition-colors ${
                        location.pathname === link.to
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

