import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { bestsellers, getProductPrice } from "@/data/products";
import oliveOilImg from "@/assets/olive-oil-bottles.jpg";
import vineyardImg from "@/assets/vineyard.jpg";
import spiritsImg from "@/assets/spirits.jpg";

const categoryImages: Record<string, string> = {
  'olive-oil': oliveOilImg,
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

const BestsellerSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t('bestseller.title')}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t('bestseller.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image || categoryImages[product.category]}
                  alt={t(product.name)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {t(product.origin)}
                </p>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">
                  {t(product.name)}
                </h3>
                {product.subtitle && (
                  <p className="text-sm text-muted-foreground mb-2">{t(product.subtitle)}</p>
                )}
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {t(product.shortDescription)}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-foreground">{getProductPrice(product)}</p>
                  <Button asChild variant="warm" size="sm">
                    <Link to={categoryLinks[product.category]}>{t('bestseller.button')}</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellerSection;
