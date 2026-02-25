import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Mail, MapPin } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-bold mb-4">
              S&G <span className="font-normal italic">Italia Gourmet</span>
            </p>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t('footer.slogan')}
            </p>
          </div>

          {/* Sortiment */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t('footer.productsTitle')}</h4>
            <div className="flex flex-col gap-2">
              <Link to="/olivenoel-essig" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.oliveOil')}</Link>
              <Link to="/weine" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.wines')}</Link>
              <Link to="/spirituosen" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.spirits')}</Link>
              <Link to="/gewuerze" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.spices')}</Link>
              <Link to="/geschenksets" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.gifts')}</Link>
            </div>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t('footer.infoTitle')}</h4>
            <div className="flex flex-col gap-2">
              <Link to="/unsere-geschichte" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.story')}</Link>
              <Link to="/kontakt" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('nav.contact')}</Link>
              <Link to="/impressum" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('footer.imprint')}</Link>
              <Link to="/datenschutz" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">{t('footer.privacy')}</Link>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">{t('footer.contactTitle')}</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-secondary" />
                <a href="mailto:sg-itgourmet@outlook.com" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  sg-itgourmet@outlook.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-secondary" />
                <p className="text-sm text-primary-foreground/70">
                  Klostergasse 15<br />74248 Ellhofen
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/50">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/impressum" className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors">{t('footer.imprint')}</Link>
            <Link to="/datenschutz" className="text-xs text-primary-foreground/50 hover:text-primary-foreground/70 transition-colors">{t('footer.privacy')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
