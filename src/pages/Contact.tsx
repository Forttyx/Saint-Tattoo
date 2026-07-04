import { Layout } from "@/components/Layout";
import { Mail, Phone, Instagram, Facebook, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <Layout showEchelonFooter>
      <section className="container-wide py-16 md:py-24 min-h-[calc(100vh-200px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-12">
            <div>
              <h1 className="text-display mb-6 animate-fade-in-up">
                Pojďme<br />spolupracovat.
              </h1>
              <p className="text-xl text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                Máš nápad na tetování? Ozvi se nám a domluvíme se na detailech.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <a
                href="mailto:ba6.4rt@seznam.cz"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <Mail size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>ba6.4rt@seznam.cz</span>
              </a>

              <a
                href="tel:+420603822911"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <Phone size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>603 822 911</span>
              </a>

              <a
                href="https://www.instagram.com/all_saints_tattoo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <Instagram size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>@all_saints_tattoo</span>
              </a>

              <a
                href="https://www.facebook.com/allsaintstattoosalon/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-lg hover-highlight group"
              >
                <Facebook size={20} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span>All Saints Tattoo Salon</span>
              </a>
            </div>

            {/* Kde nás najdeš */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <p className="text-label mb-2">Kde nás najdeš</p>
              <a
                href="https://maps.google.com/?q=Pod+V%C5%A1emi+svat%C3%BDmi+204/1,+301+00+Plze%C5%88"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-lg hover-highlight group"
              >
                <MapPin size={20} className="text-muted-foreground group-hover:text-accent transition-colors mt-1 shrink-0" />
                <span>Pod Všemi svatými 204/1<br />301 00 Plzeň – Severní Předměstí</span>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="hidden lg:block">
            <div className="aspect-[4/5] bg-secondary overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?w=800&h=1000&fit=crop"
                alt="Tetovací studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
