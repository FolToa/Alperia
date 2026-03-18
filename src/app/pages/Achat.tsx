import { useState, useMemo } from 'react';
import { properties, stationsByDepartment } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Filter, Building2, X } from 'lucide-react';

export function Achat() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedStation, setSelectedStation] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const saleProperties = properties.filter((p) => p.category === 'sale');

  // Get available stations based on selected department
  const availableStations = useMemo(() => {
    if (selectedDepartment === 'all') {
      return [...stationsByDepartment['73'], ...stationsByDepartment['74']];
    }
    return stationsByDepartment[selectedDepartment as '73' | '74'] || [];
  }, [selectedDepartment]);

  // Reset station filter when department changes
  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    setSelectedStation('all');
  };

  const filteredProperties = saleProperties.filter((property) => {
    if (selectedDepartment !== 'all' && property.department !== selectedDepartment) {
      return false;
    }

    if (selectedStation !== 'all' && property.station !== selectedStation) {
      return false;
    }

    if (priceRange !== 'all') {
      if (priceRange === 'low' && property.price > 300000) return false;
      if (priceRange === 'medium' && (property.price <= 300000 || property.price > 800000)) return false;
      if (priceRange === 'high' && property.price <= 800000) return false;
    }

    return true;
  });

  const resetFilters = () => {
    setSelectedDepartment('all');
    setSelectedStation('all');
    setPriceRange('all');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="h-12 w-12" />
            <h1 className="text-5xl font-bold">Achat Immobilier</h1>
          </div>
          <p className="text-xl opacity-95 max-w-2xl">
            Trouvez le bien de vos rêves dans les plus belles stations de Savoie et Haute-Savoie
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="h-5 w-5" />
              <span className="font-medium text-foreground">Filtres</span>
            </div>

            <Select value={selectedDepartment} onValueChange={handleDepartmentChange}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Département" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les départements</SelectItem>
                <SelectItem value="73">Savoie (73)</SelectItem>
                <SelectItem value="74">Haute-Savoie (74)</SelectItem>
              </SelectContent>
            </Select>

            {selectedDepartment !== 'all' && (
              <Select value={selectedStation} onValueChange={setSelectedStation}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Station" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les stations</SelectItem>
                  {availableStations.map((station) => (
                    <SelectItem key={station} value={station}>
                      {station}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les budgets</SelectItem>
                <SelectItem value="low">Moins de 300 000 €</SelectItem>
                <SelectItem value="medium">300 000 € - 800 000 €</SelectItem>
                <SelectItem value="high">Plus de 800 000 €</SelectItem>
              </SelectContent>
            </Select>

            {(selectedDepartment !== 'all' || selectedStation !== 'all' || priceRange !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="gap-1"
              >
                <X className="h-4 w-4" />
                Réinitialiser
              </Button>
            )}

            <div className="ml-auto text-sm text-muted-foreground font-medium">
              {filteredProperties.length} bien{filteredProperties.length > 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50/50 border-b border-blue-200/50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-start gap-3">
            <div className="bg-primary text-white p-2 rounded-lg">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Investissement & Résidence</h3>
              <p className="text-sm text-muted-foreground">
                Nos conseillers vous accompagnent dans votre projet d'achat : résidence principale, secondaire ou investissement locatif.
                Contactez-nous pour une estimation personnalisée.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="container mx-auto px-4 py-8">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              Aucun bien ne correspond à vos critères de recherche.
            </p>
            <Button
              className="mt-4"
              onClick={resetFilters}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}