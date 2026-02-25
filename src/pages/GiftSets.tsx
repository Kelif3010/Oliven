import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { giftSets, formatPrice } from "@/data/products";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import oilImg from "@/assets/olive-oil-bottles.jpg";

const GiftSets = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="pt-28 pb-16 lg:pb-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Gift className="h-10 w-10 text-secondary mx-auto mb-4" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">{t('giftsPage.heroTitle')}</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t('giftsPage.heroText')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftSets.map((set, i) => (
              <motion.div
                key={set.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video">
                  <img src={oilImg} alt={set.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{t(set.name)}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{t(set.subtitle)}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {set.occasions.map(o => (
                      <span key={o} className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground">{t(o)}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-serif text-2xl font-bold text-foreground">{formatPrice(set.price)}</p>
                    <Button variant="warm" size="sm">
                      <a href={`mailto:sg-itgourmet@outlook.com?subject=Bestellung: ${t(set.name)}`}>{t('giftsPage.inquire')}</a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-card border border-border rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{t('giftsPage.customTitle')}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t('giftsPage.customText')}
            </p>
            <Button asChild variant="warm">
              <a href={`mailto:sg-itgourmet@outlook.com?subject=${encodeURIComponent(t('giftsPage.customEmailSubject'))}`}>{t('giftsPage.customButton')}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default GiftSets;
