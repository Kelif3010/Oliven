import { Leaf, Award, Truck, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const TrustBanner = () => {
  const { t } = useTranslation();

  const trustItems = [
    { id: 'origin', icon: Leaf, title: t('trustBanner.item1.title'), text: t('trustBanner.item1.text') },
    { id: 'quality', icon: Award, title: t('trustBanner.item2.title'), text: t('trustBanner.item2.text') },
    { id: 'shipping', icon: Truck, title: t('trustBanner.item3.title'), text: t('trustBanner.item3.text') },
    { id: 'purity', icon: Heart, title: t('trustBanner.item4.title'), text: t('trustBanner.item4.text') },
  ];

  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;

