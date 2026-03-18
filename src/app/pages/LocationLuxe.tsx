import { useState, useMemo } from 'react';
import { properties, stationsByDepartment } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { Button } from '../components/ui/button';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { CalendarIcon, Filter, Sparkles, X } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { DateRange } from 'react-day-picker';

export function LocationLuxe() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedStation, setSelectedStation] = useState<string>('all');

  const luxuryProperties = properties.filter((p) => p.category === 'luxury');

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

  const filteredProperties = luxuryProperties.filter((property) => {
    if (selectedDepartment !== 'all' && property.department !== selectedDepartment) {
      return false;
    }
    if (selectedStation !== 'all' && property.station !== selectedStation) {
      return false;
    }
    return true;
  });

  const resetFilters = () => {
    setDateRange(undefined);
    setSelectedDepartment('all');
    setSelectedStation('all');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="h-12 w-12" />
            <h1 className="text-5xl font-bold">Location Chalets de Luxe</h1>
          </div>
          <p className="text-xl opacity-95 max-w-3xl">
            Vivez une expérience d'exception dans nos chalets haut de gamme avec spa, conciergerie et prestations premium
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

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal min-w-[240px]">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dateRange?.from ? (
                    dateRange.to ? (
                      <>
                        {format(dateRange.from, 'dd MMM', { locale: fr })} -{' '}
                        {format(dateRange.to, 'dd MMM yyyy', { locale: fr })}
                      </>
                    ) : (
                      format(dateRange.from, 'dd MMM yyyy', { locale: fr })
                    )
                  ) : (
                    <span>Dates de séjour</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={2}
                  locale={fr}
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>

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

            {(dateRange?.from || selectedDepartment !== 'all' || selectedStation !== 'all') && (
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
              {filteredProperties.length} chalet{filteredProperties.length > 1 ? 's' : ''}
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
              Aucun chalet ne correspond à vos critères de recherche.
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