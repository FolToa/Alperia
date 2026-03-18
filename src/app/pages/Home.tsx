import { Link } from 'react-router';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Home as HomeIcon, Sparkles, Building2 } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(47, 103, 125, 0.7), rgba(47, 103, 125, 0.7)), url('https://images.unsplash.com/photo-1753803461924-bfbd2e477bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBhbHBzJTIwcGVha3N8ZW58MXx8fHwxNzczNjU3Nzk3fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
        }}
      >
        <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Bienvenue chez Alpéria
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl">
            Votre spécialiste de la location et de l'achat immobilier en Savoie (73) et Haute-Savoie (74)
          </p>
          <Button size="lg" variant="secondary" asChild>
            <a href="#services">Découvrir nos services</a>
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Nos Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choisissez le service qui correspond à vos besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Location Standard */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HomeIcon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Location Standard</h3>
                <p className="text-muted-foreground mb-6">
                  Chalets confortables et authentiques pour des vacances en famille ou entre amis
                </p>
                <ul className="text-sm text-left space-y-2 mb-6">
                  <li>✓ Chalets tout confort</li>
                  <li>✓ Proximité des pistes</li>
                  <li>✓ Prix attractifs</li>
                  <li>✓ Idéal familles</li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/location-standard">Voir les chalets</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Location Luxe */}
            <Card className="hover:shadow-xl transition-shadow border-2 border-primary">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Location Luxe</h3>
                <Badge className="mb-3 bg-primary">Notre spécialité</Badge>
                <p className="text-muted-foreground mb-6">
                  Chalets d'exception avec spa, conciergerie et prestations haut de gamme
                </p>
                <ul className="text-sm text-left space-y-2 mb-6">
                  <li>✓ Chalets prestigieux</li>
                  <li>✓ Spa & Jacuzzi privatifs</li>
                  <li>✓ Service conciergerie</li>
                  <li>✓ Équipements premium</li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/location-luxe">Découvrir le luxe</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Achat */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building2 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Achat Immobilier</h3>
                <p className="text-muted-foreground mb-6">
                  Trouvez le bien de vos rêves dans les plus belles stations des Alpes
                </p>
                <ul className="text-sm text-left space-y-2 mb-6">
                  <li>✓ Chalets & appartements</li>
                  <li>✓ Investissement locatif</li>
                  <li>✓ Résidence principale</li>
                  <li>✓ Accompagnement personnalisé</li>
                </ul>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/achat">Voir les biens</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Nos Destinations</h2>
            <p className="text-lg text-muted-foreground">
              Présents dans les plus belles stations de Savoie et Haute-Savoie
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              'Courchevel',
              'Val d\'Isère',
              'Méribel',
              'Tignes',
              'Chamonix',
              'Megève',
              'La Clusaz',
              'Avoriaz',
            ].map((station) => (
              <div
                key={station}
                className="bg-secondary/50 rounded-lg p-4 text-center font-medium hover:bg-primary hover:text-white transition-colors cursor-pointer"
              >
                {station}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à réserver vos prochaines vacances ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contactez-nous pour obtenir des conseils personnalisés
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Nous contacter</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary" asChild>
              <Link to="/faq">Voir la FAQ</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      {children}
    </span>
  );
}