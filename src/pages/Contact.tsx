import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Contact = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:sg-itgourmet@outlook.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nE-Mail: ${form.email}\n\n${form.message}`)}`;
  };

  return (
    <section className="pt-28 pb-20 lg:pb-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">{t('contactPage.heroTitle')}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t('contactPage.heroText')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <Mail className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{t('contactPage.emailLabel')}</h3>
              <a href="mailto:sg-itgourmet@outlook.com" className="text-sm text-accent hover:underline">
                sg-itgourmet@outlook.com
              </a>
            </div>
            <div className="bg-card border border-border rounded-xl p-6">
              <MapPin className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{t('contactPage.addressLabel')}</h3>
              <p className="text-sm text-muted-foreground">
                S&G Italia Gourmet<br />
                Klostergasse 15<br />
                74248 Ellhofen
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-card border border-border rounded-xl p-6 md:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">{t('contactPage.name')}</label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">{t('contactPage.email')}</label>
                <input
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">{t('contactPage.subject')}</label>
              <input
                type="text"
                required
                maxLength={200}
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">{t('contactPage.message')}</label>
              <textarea
                required
                maxLength={2000}
                rows={5}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
            <Button type="submit" variant="warm" size="lg" className="w-full sm:w-auto">
              <Send className="h-4 w-4" /> {t('contactPage.send')}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
