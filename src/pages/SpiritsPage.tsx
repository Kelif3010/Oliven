import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { spirits, formatPrice, type Product } from "@/data/products";
import spiritsImg from "@/assets/spirits.jpg";

const SpiritCard = ({ spirit }: { spirit: Product }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-serif text-xl font-semibold text-foreground">{t(spirit.name)}</h3>
          {spirit.subtitle && <p className="text-sm text-muted-foreground">{t(spirit.subtitle)}</p>}
        </div>
        <p className="font-semibold text-foreground whitespace-nowrap">{formatPrice(spirit.price!)}</p>
      </div>

      <div className="flex flex-wrap gap-2 my-3 text-xs text-muted-foreground">
        {spirit.alcohol && <span className="px-2 py-0.5 bg-muted rounded-full">{spirit.alcohol}</span>}
        <span className="px-2 py-0.5 bg-muted rounded-full">{spirit.volume}</span>
        {spirit.pricePerLiter && (
          <span className="px-2 py-0.5 bg-muted rounded-full">{formatPrice(spirit.pricePerLiter)}{t('spiritsPage.perLiter')}</span>
        )}
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{t(spirit.description)}</p>

      {spirit.servingTip && (
        <p className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{t('spiritsPage.serving')}</span> {t(spirit.servingTip)}
        </p>
      )}
    </motion.div>
  );
};

const SpiritsPage = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <img src={spiritsImg} alt={t('spiritsPage.heroAlt')} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">{t('spiritsPage.heroTitle')}</h1>
          <p className="text-cream/80 max-w-2xl text-sm md:text-base leading-relaxed">
            {t('spiritsPage.heroText')}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spirits.map(s => <SpiritCard key={s.id} spirit={s} />)}
          </div>
        </div>
      </section>
    </>
  );
};

export default SpiritsPage;
