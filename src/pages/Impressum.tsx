const Impressum = () => (
  <section className="pt-28 pb-20 lg:pb-28">
    <div className="container mx-auto px-4 max-w-3xl">
      <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Impressum</h1>

      <div className="prose prose-neutral max-w-none space-y-6 text-muted-foreground text-sm leading-relaxed">
        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
          <p>
            S&G Italia Gourmet<br />
            Giuseppe Stanga<br />
            Klostergasse 15<br />
            74248 Ellhofen<br />
            Deutschland
          </p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Kontakt</h2>
          <p>E-Mail: <a href="mailto:sg-itgourmet@outlook.com" className="text-accent hover:underline">sg-itgourmet@outlook.com</a></p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Umsatzsteuer-Identifikationsnummer</h2>
          <p>gemäß § 27a Umsatzsteuergesetz: DE364552483</p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p>Giuseppe Stanga<br />Klostergasse 15<br />74248 Ellhofen</p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-2">Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
            <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              https://ec.europa.eu/consumers/odr/
            </a>
          </p>
          <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Impressum;
