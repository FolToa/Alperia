import { Property } from '../types';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Bed, Users, Maximize, MapPin } from 'lucide-react';
import { Link } from 'react-router';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = () => {
    if (property.priceType === 'sale') {
      return `${property.price.toLocaleString('fr-FR')} €`;
    }
    return `${property.price.toLocaleString('fr-FR')} €/semaine`;
  };

  const getCategoryUrl = () => {
    if (property.category === 'standard') return '/location-standard';
    if (property.category === 'luxury') return '/location-luxe';
    return '/achat';
  };

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-md">
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {!property.available && (
          <Badge className="absolute top-3 right-3 bg-destructive shadow-lg">Non disponible</Badge>
        )}
        {property.category === 'luxury' && (
          <Badge className="absolute top-3 left-3 bg-primary shadow-lg">Prestige</Badge>
        )}
      </div>

      <CardContent className="p-5">
        <div className="mb-3">
          <h3 className="font-semibold text-xl mb-1.5 group-hover:text-primary transition-colors">{property.title}</h3>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{property.station}</span>
          </div>
        </div>

        <div className="flex gap-5 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms} ch.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4" />
            <span>{property.capacity} pers.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4" />
            <span>{property.surface} m²</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {property.description}
        </p>

        <div className="pt-4 border-t flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{formatPrice()}</span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Link to={`${getCategoryUrl()}/${property.id}`} className="w-full">
          <Button className="w-full group-hover:bg-primary/90 transition-colors">Voir les détails</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}