import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Trash2, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function Panier() {
  const { cart, removeFromCart, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary/20">
        <div className="text-center">
          <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-6">
            Découvrez nos biens et ajoutez-les à votre panier
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link to="/location-standard">Chalets Standard</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/location-luxe">Chalets Luxe</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const calculateItemPrice = (item: any) => {
    if (item.property.priceType === 'sale') {
      return item.property.price;
    }
    if (item.startDate && item.endDate) {
      const days = Math.ceil(
        (item.endDate.getTime() - item.startDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      return Math.ceil(item.property.price / 7 * days);
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Mon Panier</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img
                      src={item.property.images[0]}
                      alt={item.property.title}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-lg">{item.property.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {item.property.location} ({item.property.department})
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.property.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>

                      {item.property.priceType !== 'sale' && item.startDate && item.endDate && (
                        <div className="text-sm mb-2">
                          <p className="text-muted-foreground">
                            Du {format(item.startDate, 'dd MMMM yyyy', { locale: fr })} au{' '}
                            {format(item.endDate, 'dd MMMM yyyy', { locale: fr })}
                          </p>
                          <p className="text-muted-foreground">
                            {Math.ceil(
                              (item.endDate.getTime() - item.startDate.getTime()) / (1000 * 60 * 60 * 24)
                            )}{' '}
                            jours
                          </p>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-4">
                        <span className="text-sm text-muted-foreground">
                          {item.property.priceType === 'sale'
                            ? 'Prix de vente'
                            : `${item.property.price.toLocaleString('fr-FR')} €/semaine`}
                        </span>
                        <span className="text-xl font-semibold text-primary">
                          {calculateItemPrice(item).toLocaleString('fr-FR')} €
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold mb-4">Récapitulatif</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      Nombre d'articles
                    </span>
                    <span className="font-medium">{cart.length}</span>
                  </div>

                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-primary">
                        {getTotalPrice().toLocaleString('fr-FR')} €
                      </span>
                    </div>
                  </div>
                </div>

                <Button className="w-full mb-3" size="lg" asChild>
                  <Link to="/paiement">Procéder au paiement</Link>
                </Button>

                <Button variant="outline" className="w-full" asChild>
                  <Link to="/">Continuer mes recherches</Link>
                </Button>

                <div className="mt-6 p-4 bg-secondary/50 rounded-lg text-sm">
                  <p className="text-muted-foreground">
                    💡 Besoin d'aide ? Notre équipe est à votre disposition pour vous
                    accompagner dans votre réservation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
