import { Link } from 'react-router';
import { ShoppingCart, Menu } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import logo from '@/assets/logo.png';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';

export function Header() {
  const { cart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <img src={logo} alt="Alpéria" className="h-20" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-base">Location</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4">
                    <li>
                      <Link
                        to="/location-standard"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="font-medium leading-none">Chalets Standard</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Chalets confortables pour vos vacances en montagne
                        </p>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/location-luxe"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="font-medium leading-none">Chalets de Luxe</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Chalets d'exception avec prestations haut de gamme
                        </p>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              
              <NavigationMenuItem>
                <Link
                  to="/achat"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-base transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                >
                  Achat
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/contact"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-base transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                >
                  Contact
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  to="/faq"
                  className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-base transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                >
                  FAQ
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link to="/panier" className="relative">
            <Button variant="outline" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-white flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Button>
          </Link>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
          <Link to="/panier" className="relative">
            <Button variant="outline" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-white flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Button>
          </Link>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-4 mt-8">
                <div>
                  <h3 className="mb-2 px-2 font-semibold">Location</h3>
                  <Link
                    to="/location-standard"
                    className="block px-2 py-2 rounded-md hover:bg-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    Chalets Standard
                  </Link>
                  <Link
                    to="/location-luxe"
                    className="block px-2 py-2 rounded-md hover:bg-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    Chalets de Luxe
                  </Link>
                </div>
                <Link
                  to="/achat"
                  className="px-2 py-2 rounded-md hover:bg-accent font-semibold"
                  onClick={() => setMobileOpen(false)}
                >
                  Achat
                </Link>
                <Link
                  to="/contact"
                  className="px-2 py-2 rounded-md hover:bg-accent font-semibold"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/faq"
                  className="px-2 py-2 rounded-md hover:bg-accent font-semibold"
                  onClick={() => setMobileOpen(false)}
                >
                  FAQ
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}