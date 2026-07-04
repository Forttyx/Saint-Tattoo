import { Layout } from "@/components/Layout";

const artists = [
  "Tomáš Novák",
  "Jakub Dvořák",
  "Petr Svoboda",
  "Martin Horák",
  "Lukáš Černý",
];

const styles = [
  "Realismus",
  "Botanical",
  "Blackwork",
  "Abstract",
  "Black and Grey",
  "Surrealismus",
];

const About = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24">
        <div className="max-w-3xl space-y-12">
          {/* Content */}
          <div>
            <h1 className="text-display mb-8 animate-fade-in-up">O nás</h1>
            
            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <p>
                Jsme <span className="text-foreground">tetovací studio</span> s bezmála
                třicetiletou praxí. Postaráme se o tebe od A do Z – od vlastních
                originálních návrhů, přes custom nápisy až po grafiku.
              </p>
              <p>
                Každý motiv vymyslíme a nakreslíme přesně podle vašich představ.
                Stará nebo nechtěná tetování vám odborně předěláme (cover-up)
                a konzultace i profi poradenství u nás máte samozřejmě zdarma.
              </p>
            </div>
          </div>

          {/* Naši tatéři */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-label mb-6">Naši tatéři</h2>
            <ul className="space-y-3">
              {artists.map((artist) => (
                <li key={artist} className="text-lg">
                  {artist}
                </li>
              ))}
            </ul>
          </div>

          {/* Styly */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-label mb-6">Styly na které se specializujeme</h2>
            <div className="flex flex-wrap gap-3">
              {styles.map((style) => (
                <span
                  key={style}
                  className="text-sm border border-border px-4 py-2"
                >
                  {style}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
