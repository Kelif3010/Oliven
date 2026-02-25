import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import harvestImg from "@/assets/olive-harvest.jpg";

const StorySection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={harvestImg}
                alt={t('storySection.imageAlt')}
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary rounded-full flex items-center justify-center shadow-lg">
              <p className="font-serif text-secondary-foreground text-center text-xs font-semibold leading-tight">
                100%<br />Italia
              </p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-serif italic text-secondary text-lg mb-2">La Famiglia</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {t('storySection.title')}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('storySection.text1')}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {t('storySection.text2')}
            </p>
            <Button asChild variant="warm" size="lg">
              <Link to="/unsere-geschichte">{t('storySection.button')}</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
