import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import foodImg from "@/assets/food-plating.jpg";
import imgSalat from "@/assets/Condimento per insialata.jpg";
import imgTrueffel from "@/assets/Spaghettata tartufata Gewürz.jpg";
import imgAglioPeperoncino from "@/assets/Spaghettata agilo & peperoncino.jpg";
import imgFleisch from "@/assets/condimento carne alla grigila .jpg";
import imgCaprese from "@/assets/Condimento Mozeralla alla Capresse.jpg";
import imgBruschetta from "@/assets/Bruschetta mediterrana.jpg";
import imgArrabbiata from "@/assets/Alo Aghettata All Arrubiata Gewürz.jpg";
import imgPistazie from "@/assets/Spaghettata pomodoro e pistacchi Gewürz.jpg";
import imgZitronen from "@/assets/Spaghettata al limone.jpg";

interface Spice {
  id: string;
  name: string;
  categoryKey: string;
  weight: string;
  price: number;
  pricePerKg: string;
  ingredients: string;
  preparation: string;
  allergyNote: string;
  storageNote: string;
  image?: string;
}

const spices: Spice[] = [
  {
    id: "salatgewuerz",
    name: "Salatgewürz",
    categoryKey: "categorySalads",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Zwiebel, Salz, Salbei, Knoblauch, Toskanische Gewürze, Kräuter der Provence, Zitrone.",
    preparation:
      "3–4 Teelöffel des Produkts mit Olivenöl und Balsamico-Essig nach Geschmack kombinieren. Etwas ziehen lassen und als Dressing für Salate und Gemüse verwenden.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgSalat,
  },
  {
    id: "trueffelgewuerz",
    name: "Trüffelgewürz für Pasta",
    categoryKey: "categoryPasta",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Kartoffelflocken, Zwiebel, Knoblauch, Salz, Petersilie, Trüffel (0,55 %).",
    preparation:
      "5–6 Teelöffel der Gewürzmischung mit Olivenöl und etwas Nudelwasser langsam erwärmen. Die gekochten Nudeln abgießen, die Mischung hinzufügen, vorsichtig umrühren und servieren.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgTrueffel,
  },
  {
    id: "knoblauchoel-peperoni",
    name: "Knoblauchöl / Peperoni Gewürz für Pasta",
    categoryKey: "categoryPasta",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Chili, Knoblauch, Zwiebel, Salz, Petersilie.",
    preparation:
      "3–4 Teelöffel der Gewürzmischung mit Olivenöl und etwas Nudelwasser langsam erwärmen. Die gekochten Nudeln abgießen, die Mischung hinzufügen, vorsichtig umrühren und servieren.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgAglioPeperoncino,
  },
  {
    id: "fleischgewuerz",
    name: "Fleischgewürzmischung",
    categoryKey: "categoryMeat",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Meersalz, Rosmarin, Thymian, Salbei, Oregano.",
    preparation:
      "Ideal für helles und rotes Fleisch. Vor dem Kochen etwas Würzmischung mit einem Löffel Olivenöl hinzufügen und kurz ziehen lassen – oder während des Kochens großzügig darüberstreuen.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgFleisch,
  },
  {
    id: "pizzagewuerz",
    name: "Pizzagewürz",
    categoryKey: "categoryPizza",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Tomate, Knoblauch, Oregano, Meersalz.",
    preparation:
      "Die Hälfte des Beutelinhalts in einer Pfanne bei schwacher Hitze mit etwas Olivenöl erhitzen. Ein halbes Glas Wasser hinzufügen und zu einer dicken Soße einkochen. Nach Belieben auf dem Pizzaboden verteilen.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "An einem kühlen, trockenen Ort aufbewahren.",
  },
  {
    id: "caprese-gewuerz",
    name: "Mozzarella alla Caprese Gewürz",
    categoryKey: "categorySalads",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Basilikum, Oregano, Tomaten, Meersalz.",
    preparation:
      "3–4 Teelöffel Würzmischung in etwas Olivenöl geben und einige Minuten ziehen lassen. Zusammen mit Balsamico-Essig als Dressing verwenden.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgCaprese,
  },
  {
    id: "bruschetta-gewuerz",
    name: "Bruschetta Gewürz",
    categoryKey: "categoryPizza",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Tomate, Salz, Oregano, Knoblauch, Karotten, schwarze Oliven, Kapern.",
    preparation:
      "Die Hälfte des Beutelinhalts in einer Pfanne mit ausreichend Olivenöl bei schwacher Hitze erhitzen und ein halbes Glas Wasser hinzufügen. Mit einigen frischen Tomaten abschmecken und auf geröstetes Brot gießen.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "An einem kühlen, trockenen Ort aufbewahren.",
    image: imgBruschetta,
  },
  {
    id: "arrabbiata-gewuerz",
    name: "all'Arrabbiata Gewürz für Pasta",
    categoryKey: "categoryPasta",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Chilischote, Knoblauch, Salz, Petersilie.",
    preparation:
      "3–4 Teelöffel der Würzmischung mit Olivenöl und etwas Nudelwasser langsam erwärmen. Die gekochten Nudeln abgießen, die Mischung hinzufügen, vorsichtig vermengen und servieren.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgArrabbiata,
  },
  {
    id: "tomate-pistazie-gewuerz",
    name: "Tomate / Pistazie Gewürz für Pasta",
    categoryKey: "categoryPasta",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Tomaten, Pistazienkerne, Salz, Petersilie.",
    preparation:
      "3–4 Teelöffel des Produkts mit Salz und etwas Kochwasser erwärmen. Frische Tomatensoße hinzufügen. Die gekochten Nudeln abgießen (bevorzugt Spaghetti), die Mischung unterrühren und servieren.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgPistazie,
  },
  {
    id: "zitronen-gewuerz",
    name: "Zitronen Gewürz für Pasta",
    categoryKey: "categoryPasta",
    weight: "100 g",
    price: 7.0,
    pricePerKg: "70,00 €/kg",
    ingredients: "Tomaten, Zitrone (0,7 %), Minze, Salz, Petersilie, Kurkuma.",
    preparation:
      "3–4 Teelöffel der Gewürzmischung mit Olivenöl langsam erwärmen. Nach Belieben etwas Nudelwasser und frische Tomaten hinzufügen. Die gekochten Nudeln abgießen, die Mischung unterrühren und servieren.",
    allergyNote: "Kann Spuren von Sellerie, Senf, Soja und Sesam enthalten.",
    storageNote: "Kühl und trocken lagern.",
    image: imgZitronen,
  },
];

const categoryColorMap: Record<string, string> = {
  "categoryPasta": "bg-secondary/20 text-secondary-foreground",
  "categorySalads": "bg-primary/15 text-primary",
  "categoryMeat": "bg-muted text-muted-foreground",
  "categoryPizza": "bg-secondary/10 text-secondary-foreground",
};

const SpiceCard = ({ spice, index }: { spice: Spice; index: number }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.1 }}
      className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >
      {spice.image ? (
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={spice.image}
            alt={`${spice.name} – S&G Italia Gourmet`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="aspect-[4/3] bg-muted flex items-center justify-center">
          <span className="text-4xl">🌿</span>
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 pr-3">
            <span className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-full mb-2 ${categoryColorMap[spice.categoryKey] ?? "bg-muted text-muted-foreground"}`}>
              {t(`spicesPage.${spice.categoryKey}`)}
            </span>
            <h3 className="font-serif text-lg font-semibold text-foreground leading-snug">
              {spice.name}
            </h3>
          </div>
          <div className="text-right whitespace-nowrap">
            <p className="font-bold text-foreground text-lg">{spice.price.toFixed(2).replace(".", ",")} €</p>
            <p className="text-xs text-muted-foreground">{spice.weight}</p>
            <p className="text-xs text-muted-foreground">{spice.pricePerKg}</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <p className="font-medium text-foreground mb-0.5">{t('spicesPage.ingredientsLabel')}</p>
            <p className="text-muted-foreground leading-relaxed">{spice.ingredients}</p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-0.5">{t('spicesPage.preparationLabel')}</p>
            <p className="text-muted-foreground leading-relaxed italic">{spice.preparation}</p>
          </div>
          <div className="pt-2 border-t border-border space-y-1">
            <p className="text-xs text-muted-foreground">{spice.allergyNote}</p>
            <p className="text-xs text-muted-foreground">{spice.storageNote}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GewuerzePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative h-[50vh] min-h-[350px] flex items-end">
        <img
          src={foodImg}
          alt="Italienische Gewürzmischungen von S&G Italia Gourmet"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 container mx-auto px-4 pb-12">
          <span className="inline-block text-secondary font-serif italic text-lg mb-2">{t('spicesPage.newBadge')}</span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">{t('spicesPage.heroTitle')}</h1>
          <p className="text-cream/80 max-w-2xl text-sm md:text-base leading-relaxed">
            {t('spicesPage.heroText')}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('spicesPage.priceLine')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spices.map((spice, i) => (
              <SpiceCard key={spice.id} spice={spice} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 bg-card border border-border rounded-2xl p-8 text-center"
          >
            <p className="font-serif italic text-secondary text-lg mb-2">{t('spicesPage.tipSubtitle')}</p>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">
              {t('spicesPage.tipTitle')}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
              {t('spicesPage.tipText')}
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default GewuerzePage;
