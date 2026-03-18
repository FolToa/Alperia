import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { LocationStandard } from './pages/LocationStandard';
import { LocationLuxe } from './pages/LocationLuxe';
import { Achat } from './pages/Achat';
import { PropertyDetail } from './pages/PropertyDetail';
import { Panier } from './pages/Panier';
import { Paiement, Confirmation } from './pages/Paiement';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'location-standard', Component: LocationStandard },
      { path: 'location-standard/:id', Component: PropertyDetail },
      { path: 'location-luxe', Component: LocationLuxe },
      { path: 'location-luxe/:id', Component: PropertyDetail },
      { path: 'achat', Component: Achat },
      { path: 'achat/:id', Component: PropertyDetail },
      { path: 'panier', Component: Panier },
      { path: 'paiement', Component: Paiement },
      { path: 'confirmation', Component: Confirmation },
      { path: 'contact', Component: Contact },
      { path: 'faq', Component: FAQ },
    ],
  },
]);
