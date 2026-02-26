import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { oliveOils, vinegars, formatPrice, type Product } from "@/data/products";
import oliveOilImg from "@/assets/olive-oil-bottles.jpg";
import heroImg from "@/assets/hero-olive-grove.jpg";

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const { t } = useTranslation();
  const priceDisplay = product.sizes
    ? `ab ${formatPrice(product.sizes[0].price)}`
    : formatPrice(product.price!);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500"
    >
      <div className="aspect-square overflow-hidden bg-muted/20">
        <img
          src={product.image || oliveOilImg}
          alt={t(product.name)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t(product.origin)}</p>
        <h3 className="font-serif text-xl font-bold text-foreground mb-1">{t(product.name)}</h3>
        {product.subtitle && (
          <p className="text-sm text-muted-foreground mb-2">{t(product.subtitle)}</p>
        )}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {t(product.shortDescription)}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-serif text-xl font-bold text-foreground">{priceDisplay}</p>
          <Button asChild variant="warm" size="sm">
            <Link to={`/olivenoel-essig/${product.id}`}>
              {t('common.showDetails')} <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </Button>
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
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-10">
            {t('oliveOilPage.sectionOils')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {oliveOils.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* Essig */}
      <section className="py-16 lg:py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-10">
            {t('oliveOilPage.sectionVinegar')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vinegars.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
    </>
  );
};

export default OliveOilPage;
