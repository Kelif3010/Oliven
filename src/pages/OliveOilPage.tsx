import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { oliveOils, vinegars, formatPrice, type Product } from "@/data/products";
import FlavorProfile from "@/components/products/FlavorProfile";
import oliveOilImg from "@/assets/olive-oil-bottles.jpg";
import heroImg from "@/assets/hero-olive-grove.jpg";

const ProductDetail = ({ product }: { product: Product }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl border border-border overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-square overflow-hidden bg-muted/20">
          <img src={product.image || oliveOilImg} alt={t(product.name)} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-center">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{t(product.origin)}</p>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-1">{t(product.name)}</h3>
          {product.subtitle && <p className="text-muted-foreground mb-3">{t(product.subtitle)}</p>}

          {product.badges && (
            <div className="flex flex-wrap gap-2 mb-4">
              {product.badges.map(b => (
                <span key={b} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{t(b)}</span>
              ))}
            </div>
          )}

          <p className="text-muted-foreground text-sm leading-relaxed mb-5">{t(product.description)}</p>

          {product.flavor && <div className="mb-5"><FlavorProfile flavor={product.flavor} /></div>}

          {product.pairings && (
            <p className="text-sm text-muted-foreground mb-5">
              <span className="font-medium text-foreground">{t('oliveOilPage.pairings')}</span> {t(product.pairings)}
            </p>
          )}

          {product.ingredients && (
            <p className="text-sm text-muted-foreground mb-5">
              <span className="font-medium text-foreground">{t('oliveOilPage.ingredients')}</span> {t(product.ingredients)}
            </p>
          )}

          {/* Pricing */}
          <div className="border-t border-border pt-4">
            {product.sizes ? (
              <div className="space-y-2">
                {product.sizes.map(s => (
                  <div key={s.label} className="flex justify-between items-center">
                    <span className="text-sm text-foreground">{s.label}</span>
                    <div className="text-right">
                      <span className="font-semibold text-foreground">{formatPrice(s.price)}</span>
                      <span className="text-xs text-muted-foreground ml-2">({formatPrice(s.pricePerLiter)}{t('oliveOilPage.perLiter')})</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <span className="text-sm text-foreground">{product.volume}</span>
                <div>
                  <span className="font-semibold text-foreground text-lg">{formatPrice(product.price!)}</span>
                  {product.pricePerLiter && (
                    <span className="text-xs text-muted-foreground ml-2">({formatPrice(product.pricePerLiter)}{t('oliveOilPage.perLiter')})</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const OliveOilPage = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <img src={heroImg} alt={t('oliveOilPage.heroAlt')} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">{t('oliveOilPage.heroTitle')}</h1>
          <p className="text-cream/80 max-w-2xl text-sm md:text-base leading-relaxed">
            {t('oliveOilPage.heroText')}
          </p>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-primary/5 py-6 border-b border-border">
        <div className="container mx-auto px-4 flex flex-wrap gap-6 justify-center text-sm text-foreground">
          <span>{t('oliveOilPage.badge1')}</span>
          <span>{t('oliveOilPage.badge2')}</span>
          <span>{t('oliveOilPage.badge3')}</span>
          <span>{t('oliveOilPage.badge4')}</span>
        </div>
      </section>

      {/* Olivenöle */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 space-y-10">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{t('oliveOilPage.sectionOils')}</h2>
          {oliveOils.map(p => <ProductDetail key={p.id} product={p} />)}
        </div>
      </section>

      {/* Essig */}
      <section className="py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4 space-y-10">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{t('oliveOilPage.sectionVinegar')}</h2>
          {vinegars.map(p => <ProductDetail key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
};

export default OliveOilPage;
