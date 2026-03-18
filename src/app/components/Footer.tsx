import { Link } from 'react-router';
import { Mail, Phone, MapPin } from 'lucide-react';
import logo from '@/assets/logo_no_bg.png';

export function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img src={logo} alt="Alpéria" className="h-20" />
            </div>
            <p className="text-sm text-white/80">
              Votre spécialiste de la location et de l'achat de biens immobiliers en montagne.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Nos Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/location-standard" className="text-white/80 hover:text-white transition-colors">
                  Location Standard
                </Link>
              </li>
              <li>
                <Link to="/location-luxe" className="text-white/80 hover:text-white transition-colors">
                  Location Luxe
                </Link>
              </li>
              <li>
                <Link to="/achat" className="text-white/80 hover:text-white transition-colors">
                  Achat Immobilier
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Informations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/80 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Savoie (73) & Haute-Savoie (74)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+33 4 79 00 00 00</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>contact@alperia.fr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; 2026 Alpéria. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}