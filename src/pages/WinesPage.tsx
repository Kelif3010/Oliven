import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { wines, formatPrice, type Product } from "@/data/products";
import vineyardImg from "@/assets/vineyard.jpg";

const WineCard = ({ wine }: { wine: Product }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl border border-border overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="aspect-square md:aspect-auto bg-muted">
          <img src={vineyardImg} alt={t(wine.name)} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between mb-1">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{t(wine.origin)}</p>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">{t(wine.name)}</h3>
              {wine.subtitle && <p className="text-muted-foreground text-sm">{t(wine.subtitle)}</p>}
            </div>
            <p className="font-serif text-2xl font-bold text-foreground">{formatPrice(wine.price!)}</p>
          </div>

          <div className="flex flex-wrap gap-2 my-4 text-xs text-muted-foreground">
            {wine.wineType && <span className="px-2.5 py-1 bg-muted rounded-full">{t(wine.wineType)}</span>}
            {wine.year && <span className="px-2.5 py-1 bg-muted rounded-full">{t('winesPage.vintage')} {wine.year}</span>}
            {wine.alcohol && <span className="px-2.5 py-1 bg-muted rounded-full">{wine.alcohol}</span>}
            <span className="px-2.5 py-1 bg-muted rounded-full">{wine.volume}</span>
          </div>

          {wine.grape && (
            <p className="text-sm text-muted-foreground mb-3">
              <span className="font-medium text-foreground">{t('winesPage.grape')}</span> {t(wine.grape)}
            </p>
          )}

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{t(wine.description)}</p>

          {wine.pairings && (
            <p className="text-sm text-muted-foreground mb-3">
              <span className="font-medium text-foreground">{t('winesPage.pairings')}</span> {t(wine.pairings)}
            </p>
          )}
          {wine.servingTip && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{t('winesPage.serving')}</span> {t(wine.servingTip)}
            </p>
          )}

          {wine.discountPrice && (
            <div className="mt-4 p-3 bg-primary/5 rounded-lg text-sm">
              <span className="font-medium text-primary">{wine.discountNote ? t(wine.discountNote) : ''}: {formatPrice(wine.discountPrice)} {t('winesPage.perBottle')}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const WinesPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <img src={vineyardImg} alt={t('winesPage.heroAlt')} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">{t('winesPage.heroTitle')}</h1>
          <p className="text-cream/80 max-w-2xl text-sm md:text-base leading-relaxed">
            {t('winesPage.heroText')}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 space-y-10">
          {wines.map(w => <WineCard key={w.id} wine={w} />)}
        </div>
      </section>
    </>
  );
};

export default WinesPage;
