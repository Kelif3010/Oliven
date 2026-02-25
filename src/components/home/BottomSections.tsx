import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import vineyardImg from "@/assets/vineyard.jpg";
import spiritsImg from "@/assets/spirits.jpg";
import foodImg from "@/assets/food-plating.jpg";
import { useState } from "react";

const WineSpiritsTeaser = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl overflow-hidden h-[350px]"
          >
            <img src={vineyardImg} alt={t('wineSpiritsTeaser.winesAlt')} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-2">{t('wineSpiritsTeaser.winesTitle')}</h3>
              <p className="text-cream/80 text-sm mb-4">{t('wineSpiritsTeaser.winesSubtitle')}</p>
              <Button asChild variant="hero" size="sm">
                <Link to="/weine">{t('wineSpiritsTeaser.button')} <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="group relative rounded-2xl overflow-hidden h-[350px]"
          >
            <img src={spiritsImg} alt={t('wineSpiritsTeaser.spiritsAlt')} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-2">{t('wineSpiritsTeaser.spiritsTitle')}</h3>
              <p className="text-cream/80 text-sm mb-4">{t('wineSpiritsTeaser.spiritsSubtitle')}</p>
              <Button asChild variant="hero" size="sm">
                <Link to="/spirituosen">{t('wineSpiritsTeaser.button')} <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const RecipeTeaser = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-serif italic text-secondary text-lg mb-2">{t('recipeTeaser.subtitle')}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('recipeTeaser.title')}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-3">
              {t('recipeTeaser.text')}
            </p>
            <p className="text-sm text-muted-foreground mb-6">{t('recipeTeaser.meta')}</p>
            <Button asChild variant="warm" size="lg">
              <Link to="/rezepte">{t('recipeTeaser.button')}</Link>
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-xl"
          >
            <img src={foodImg} alt={t('recipeTeaser.imageAlt')} className="w-full h-[350px] object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const NewsletterSection = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");

  return (
    <section className="py-20 lg:py-28 bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            {t('newsletter.title')}
          </h2>
          <p className="text-accent-foreground/80 mb-8">
            {t('newsletter.text')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletter.placeholder')}
                className="w-full h-11 pl-10 pr-4 rounded-md bg-background text-foreground border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <Button variant="default" className="whitespace-nowrap">
              {t('newsletter.button')}
            </Button>
          </div>
          <p className="text-xs text-accent-foreground/50 mt-4">
            {t('newsletter.privacy')}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export { WineSpiritsTeaser, RecipeTeaser, NewsletterSection };
