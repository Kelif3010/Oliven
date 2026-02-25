import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { BookOpen } from "lucide-react";
import foodImg from "@/assets/food-plating.jpg";

const Recipes = () => {
  const { t } = useTranslation();

  const articles = [
    { title: t('recipesPage.article1.title'), category: t('recipesPage.article1.category'), time: t('recipesPage.article1.time') },
    { title: t('recipesPage.article2.title'), category: t('recipesPage.article2.category'), time: t('recipesPage.article2.time') },
    { title: t('recipesPage.article3.title'), category: t('recipesPage.article3.category'), time: t('recipesPage.article3.time') },
    { title: t('recipesPage.article4.title'), category: t('recipesPage.article4.category'), time: t('recipesPage.article4.time') },
    { title: t('recipesPage.article5.title'), category: t('recipesPage.article5.category'), time: t('recipesPage.article5.time') },
    { title: t('recipesPage.article6.title'), category: t('recipesPage.article6.category'), time: t('recipesPage.article6.time') },
  ];

  return (
    <>
      <section className="pt-28 pb-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <BookOpen className="h-10 w-10 text-secondary mx-auto mb-4" />
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">{t('recipesPage.heroTitle')}</h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t('recipesPage.heroText')}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow group cursor-pointer"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={foodImg} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">{article.category}</span>
                    <span className="text-xs text-muted-foreground">{article.time}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">{article.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center bg-card border border-border rounded-xl p-8 max-w-xl mx-auto">
            <p className="text-muted-foreground text-sm">
              {t('recipesPage.comingSoon')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Recipes;
