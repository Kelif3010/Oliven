import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ArrowLeft, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { allProducts, formatPrice } from "@/data/products";
import FlavorProfile from "@/components/products/FlavorProfile";
import oliveOilImg from "@/assets/olive-oil-bottles.jpg";
import vineyardImg from "@/assets/vineyard.jpg";
import spiritsImg from "@/assets/spirits.jpg";
import heroGroveImg from "@/assets/hero-olive-grove.jpg";

const categoryImages: Record<string, string> = {
  'olive-oil': heroGroveImg,
  'vinegar': oliveOilImg,
  'wine': vineyardImg,
  'spirit': spiritsImg,
};

const categoryLinks: Record<string, string> = {
  'olive-oil': '/olivenoel-essig',
  'vinegar': '/olivenoel-essig',
  'wine': '/weine',
  'spirit': '/spirituosen',
};

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const product = allProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <p className="text-muted-foreground mb-4">{t('common.productNotFound')}</p>
        <Button onClick={() => navigate(-1)} variant="warm">
          <ArrowLeft className="h-4 w-4 mr-2" /> {t('common.back')}
        </Button>
      </div>
    );
  }

  const heroImage = product.image || categoryImages[product.category];
  const backLink = categoryLinks[product.category];
  const categoryLabel =
    product.category === 'wine' ? t('nav.wines') :
    product.category === 'spirit' ? t('nav.spirits') :
    t('nav.oliveOil');

  const emailSubject = `${t('common.inquireSubject')}: ${t(product.name)}`;

  const priceDisplay = product.sizes
    ? `ab ${formatPrice(product.sizes[0].price)}`
    : formatPrice(product.price!);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[420px] flex items-end">
        <img
          src={heroImage}
          alt={t(product.name)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Back button */}
        <Link
          to={backLink}
          className="absolute top-24 left-4 lg:left-8 z-20 flex items-center gap-2 text-cream/80 hover:text-cream transition-colors text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('common.backTo')} {categoryLabel}
        </Link>

        <div className="relative z-10 container mx-auto px-4 pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-cream/60 text-xs uppercase tracking-widest mb-1">{t(product.origin)}</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-1">
              {t(product.name)}
            </h1>
            {product.subtitle && (
              <p className="text-cream/80 text-lg md:text-xl">{t(product.subtitle)}</p>
            )}
            {product.wineType && (
              <p className="text-cream/70 text-sm mt-1">{t(product.wineType)}{product.year ? ` · ${t('winesPage.vintage')} ${product.year}` : ''}</p>
            )}
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="text-cream/70 text-xs uppercase tracking-wider mb-0.5">{t('common.pricing')}</p>
              <p className="font-serif text-3xl font-bold text-cream">{priceDisplay}</p>
              {product.alcohol && <p className="text-cream/60 text-xs mt-0.5">{product.alcohol}</p>}
            </div>
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold whitespace-nowrap">
              <a href={`mailto:sg-itgourmet@outlook.com?subject=${encodeURIComponent(emailSubject)}`}>
                <Mail className="h-4 w-4 mr-2" /> {t('common.inquire')}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Detail Content */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left: Description + Flavor Profile + Extra Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Badges */}
              {product.badges && (
                <div className="flex flex-wrap gap-2">
                  {product.badges.map(b => (
                    <span key={b} className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {t(b)}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed text-base">{t(product.description)}</p>

              {/* Flavor Profile */}
              {product.flavor && (
                <div className="bg-card border border-border rounded-xl p-6">
                  <FlavorProfile flavor={product.flavor} />
                </div>
              )}

              {/* Pairings */}
              {product.pairings && (
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {t('oliveOilPage.pairings')}
                  </h3>
                  <p className="text-muted-foreground">{t(product.pairings)}</p>
                </div>
              )}

              {/* Ingredients */}
              {product.ingredients && (
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {t('oliveOilPage.ingredients')}
                  </h3>
                  <p className="text-muted-foreground">{t(product.ingredients)}</p>
                </div>
              )}

              {/* Grape */}
              {product.grape && (
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {t('winesPage.grape')}
                  </h3>
                  <p className="text-muted-foreground">{t(product.grape)}</p>
                </div>
              )}

              {/* Serving Tip */}
              {product.servingTip && (
                <div>
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {t('winesPage.serving')}
                  </h3>
                  <p className="text-muted-foreground">{t(product.servingTip)}</p>
                </div>
              )}
            </motion.div>

            {/* Right: Pricing Card (sticky) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-foreground">{t('common.pricing')}</h3>

                {/* Sizes */}
                {product.sizes ? (
                  <div className="space-y-2">
                    {product.sizes.map(s => (
                      <div key={s.label} className="flex justify-between items-center py-2.5 border-b border-border last:border-0">
                        <span className="text-foreground font-medium">{s.label}</span>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">{formatPrice(s.price)}</p>
                          <p className="text-xs text-muted-foreground">{formatPrice(s.pricePerLiter)}{t('oliveOilPage.perLiter')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex justify-between items-center py-2.5 border-b border-border">
                    <span className="text-foreground font-medium">{product.volume}</span>
                    <div className="text-right">
                      <p className="font-semibold text-foreground text-xl">{formatPrice(product.price!)}</p>
                      {product.pricePerLiter && (
                        <p className="text-xs text-muted-foreground">
                          {formatPrice(product.pricePerLiter)}{t('oliveOilPage.perLiter')}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Discount */}
                {product.discountPrice && (
                  <div className="p-3 bg-primary/5 rounded-lg text-sm">
                    <p className="font-medium text-primary">
                      {product.discountNote ? t(product.discountNote) : ''}: {formatPrice(product.discountPrice)} {t('winesPage.perBottle')}
                    </p>
                  </div>
                )}

                {/* CTA */}
                <Button asChild variant="warm" size="lg" className="w-full">
                  <a href={`mailto:sg-itgourmet@outlook.com?subject=${encodeURIComponent(emailSubject)}`}>
                    <Mail className="h-4 w-4 mr-2" /> {t('common.inquire')}
                  </a>
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  sg-itgourmet@outlook.com
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetailPage;
