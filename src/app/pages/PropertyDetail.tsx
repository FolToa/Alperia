import { useParams, useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { properties } from '../data/properties';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { useCart } from '../context/CartContext';
import { CalendarIcon, Bed, Users, Maximize, MapPin, Check, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'sonner';
import { DateRange } from 'react-day-picker';
import { useReservations } from '@/hooks/useReservations';
import '@/styles/index.css'

export function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [selectedImage, setSelectedImage] = useState(0);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Bien non trouvé</h1>
          <Button onClick={() => navigate(-1)}>Retour</Button>
        </div>
      </div>
    );
  }

  const { getDisabledDates, isRangeAvailable } = useReservations();
  const disabledDates = getDisabledDates(property.id);


  const handleAddToCart = () => {
    if (property.priceType !== 'sale' && (!dateRange?.from || !dateRange?.to)) {
      toast.error('Veuillez sélectionner des dates pour votre séjour');
      return;
    }

    if (!property.available) {
      toast.error('Ce bien n\'est pas disponible actuellement');
      return;
    }

    addToCart({
      property,
      startDate: dateRange?.from,
      endDate: dateRange?.to,
    });

    toast.success('Ajouté au panier !');
    navigate('/panier');
  };

  const formatPrice = () => {
    if (property.priceType === 'sale') {
      return `${property.price.toLocaleString('fr-FR')} €`;
    }
    return `${property.price.toLocaleString('fr-FR')} €/semaine`;
  };

  const calculateTotalPrice = () => {
    if (property.priceType === 'sale') {
      return property.price;
    }
    if (dateRange?.from && dateRange?.to) {
      const days = Math.ceil(
        (dateRange?.to.getTime() - dateRange?.from.getTime()) / (1000 * 60 * 60 * 24)
      );
      return Math.ceil(property.price / 7 * days);
    }
    return 0;
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images & Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-4 rounded-lg overflow-hidden">
              <img
                src={property.images[selectedImage]}
                alt={property.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Image Gallery */}
            {property.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 mb-8">
                {property.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt={`${property.title} ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Property Info */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-5 w-5" />
                      <span className="text-lg">
                        {property.location} ({property.department})
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">{formatPrice()}</div>
                  </div>
                </div>

                <div className="flex gap-6 py-4 border-y">
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-muted-foreground" />
                    <span>{property.bedrooms} chambres</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span>{property.capacity} personnes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="h-5 w-5 text-muted-foreground" />
                    <span>{property.surface} m²</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h2 className="text-xl font-semibold mb-3">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                <div className="mt-6">
                  <h2 className="text-xl font-semibold mb-3">Équipements & Services</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        <span className="text-sm">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">
                  {property.priceType === 'sale' ? 'Demande d\'information' : 'Réservation'}
                </h3>

                {property.priceType !== 'sale' && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Dates de séjour</label>
                    <div className="relative" ref={calendarRef}>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                        onClick={() => setCalendarOpen(!calendarOpen)}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange?.from ? (
                          dateRange?.to ? (
                            <>{format(dateRange.from, 'dd MMM', { locale: fr })} - {format(dateRange.to, 'dd MMM yyyy', { locale: fr })}</>
                          ) : (
                            format(dateRange.from, 'dd MMM yyyy', { locale: fr })
                          )
                        ) : (
                          <span>Choisir les dates</span>
                        )}
                      </Button>

                      {calendarOpen && (
                        <div className="absolute top-full mt-2 z-50 bg-white rounded-lg shadow-lg border">
                          <Calendar
                            mode="range"
                            selected={dateRange}
                            onSelect={(range) => {
                              if (range?.from && range?.to) {
                                if (!isRangeAvailable(property.id, range.from, range.to)) {
                                  toast.error('Ces dates chevauchent une réservation existante');
                                  setDateRange(undefined);
                                  return;
                                }
                                setCalendarOpen(false);
                              }
                              setDateRange(range);
                            }}
                            numberOfMonths={1}
                            locale={fr}
                            disabled={[{ before: new Date() }, ...disabledDates]}
                            modifiers={{
                              booked: disabledDates
                            }}
                            modifiersClassNames={{
                              booked: 'day-booked'
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {property.priceType !== 'sale' && dateRange?.from && dateRange?.to && (
                  <div className="mb-4 p-4 bg-secondary/50 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span>Durée :</span>
                      <span className="font-medium">
                        {Math.ceil(
                          (dateRange?.to.getTime() - dateRange?.from.getTime()) / (1000 * 60 * 60 * 24)
                        )}{' '}
                        jours
                      </span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-primary">
                      <span>Total :</span>
                      <span>{calculateTotalPrice().toLocaleString('fr-FR')} €</span>
                    </div>
                  </div>
                )}

                {!property.available && (
                  <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                    Ce bien n'est actuellement pas disponible
                  </div>
                )}

                <Button
                  className="w-full mb-3"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!property.available}
                >
                  {property.priceType === 'sale' ? 'Demander des informations' : 'Ajouter au panier'}
                </Button>

                <Button variant="outline" className="w-full" asChild>
                  <a href="/contact">Contacter un conseiller</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
