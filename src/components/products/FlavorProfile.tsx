import { useTranslation } from "react-i18next";
import { type FlavorProfile as FlavorProfileType } from "@/data/products";

const FlavorProfile = ({ flavor }: { flavor: FlavorProfileType }) => {
  const { t } = useTranslation();

  const bars = [
    { label: t('flavorProfile.intensity'), value: flavor.intensity },
    { label: t('flavorProfile.fruitiness'), value: flavor.fruitiness },
    { label: t('flavorProfile.spiciness'), value: flavor.spiciness },
    { label: t('flavorProfile.bitterness'), value: flavor.bitterness },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground mb-3">{t('flavorProfile.title')}</p>
      {bars.map((bar) => (
        <div key={bar.label} className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground w-24 shrink-0">{bar.label}</span>
          <div className="flex gap-1.5 flex-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  i < bar.value ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground mt-2">
        <span className="font-medium text-foreground">{t('flavorProfile.notes')}</span> {t(flavor.notes)}
      </p>
    </div>
  );
};

export default FlavorProfile;
