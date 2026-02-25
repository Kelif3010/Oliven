import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import harvestImg from "@/assets/olive-harvest.jpg";
import heroImg from "@/assets/hero-olive-grove.jpg";
import oilImg from "@/assets/olive-oil-bottles.jpg";

const OurStory = () => {
  const { t } = useTranslation();

  const badges = [
    t('storyPage.badge1'),
    t('storyPage.badge2'),
    t('storyPage.badge3'),
    t('storyPage.badge4'),
    t('storyPage.badge5'),
    t('storyPage.badge6'),
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <img src={harvestImg} alt={t('storyPage.heroAlt')} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream">{t('storyPage.heroTitle')}</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-serif italic text-secondary text-lg mb-2">La Famiglia Stanga</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
              {t('storyPage.familyTitle')}
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('storyPage.text1')}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t('storyPage.text2')}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {t('storyPage.text3')}
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border-l-4 border-secondary pl-6 py-4 my-12"
          >
            <p className="font-serif text-2xl italic text-foreground">
              „{t('storyPage.quote')}"
            </p>
            <cite className="text-sm text-muted-foreground mt-2 block not-italic">{t('storyPage.quoteAuthor')}</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[heroImg, harvestImg, oilImg].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl overflow-hidden aspect-square"
              >
                <img src={img} alt={t('storyPage.galleryAlt')} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Badges */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">{t('storyPage.qualityTitle')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {badges.map((badge) => (
              <div key={badge} className="bg-card border border-border rounded-lg p-4 text-sm font-medium text-foreground">
                {badge}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OurStory;
