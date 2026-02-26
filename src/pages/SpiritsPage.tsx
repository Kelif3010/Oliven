import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { spirits, formatPrice, type Product } from "@/data/products";
import spiritsImg from "@/assets/spirits.jpg";

const SpiritCard = ({ spirit, index }: { spirit: Product; index: number }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }}
      className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={spiritsImg}
          alt={t(spirit.name)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6">
        <div className="flex gap-2 mb-2 flex-wrap">
          {spirit.alcohol && (
            <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-full">
              {spirit.alcohol}
            </span>
          )}
          <span className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded-full">
            {spirit.volume}
          </span>
        </div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t(spirit.origin)}</p>
        <h3 className="font-serif text-xl font-bold text-foreground mb-1">{t(spirit.name)}</h3>
        {spirit.subtitle && (
          <p className="text-sm text-muted-foreground mb-2">{t(spirit.subtitle)}</p>
        )}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {t(spirit.shortDescription)}
        </p>
        <div className="flex items-center justify-between">
          <p className="font-serif text-xl font-bold text-foreground">{formatPrice(spirit.price!)}</p>
          <Button asChild variant="warm" size="sm">
            <Link to={`/spirituosen/${spirit.id}`}>
              {t('common.showDetails')} <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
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

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {spirits.map((s, i) => <SpiritCard key={s.id} spirit={s} index={i} />)}
          </div>
        </div>
      </section>
    </>
  );
};

export default SpiritsPage;
