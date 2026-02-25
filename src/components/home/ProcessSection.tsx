import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { TreePine, Cherry, Cog, Wine } from "lucide-react";

const icons = [TreePine, Cherry, Cog, Wine];

const ProcessSection = () => {
  const { t } = useTranslation();

  const steps = [
    { icon: icons[0], title: t('process.step1.title'), description: t('process.step1.description') },
    { icon: icons[1], title: t('process.step2.title'), description: t('process.step2.description') },
    { icon: icons[2], title: t('process.step3.title'), description: t('process.step3.description') },
    { icon: icons[3], title: t('process.step4.title'), description: t('process.step4.description') },
  ];

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-serif italic text-secondary text-lg mb-2">{t('process.subtitle')}</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t('process.title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center mb-5 relative z-10 shadow-lg">
                <step.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xs font-semibold text-secondary uppercase tracking-widest mb-2">
                {t('process.stepLabel')} {i + 1}
              </span>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
