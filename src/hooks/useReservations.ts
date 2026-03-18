import { useLocalStorage } from './useLocalStorage';

export interface Reservation {
  propertyId: string;
  from: string; // ISO string
  to: string;
}

export function useReservations() {
  const [reservations, setReservations] = useLocalStorage<Reservation[]>('alperia_reservations', []);

  const addReservation = (propertyId: string, from: Date, to: Date) => {
    setReservations([
      ...reservations,
      { propertyId, from: from.toISOString(), to: to.toISOString() }
    ]);
  };

  const getDisabledDates = (propertyId: string) => {
    return reservations
      .filter(r => r.propertyId === propertyId)
      .flatMap(r => {
        const dates = [];
        const current = new Date(r.from);
        const end = new Date(r.to);
        while (current <= end) {
          dates.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }
        return dates;
      });
  };

  const isRangeAvailable = (propertyId: string, from: Date, to: Date): boolean => {
  return !reservations
    .filter(r => r.propertyId === propertyId)
    .some(r => {
      const resFrom = new Date(r.from);
      const resTo = new Date(r.to);
      // Chevauchement si les plages se croisent
      return from <= resTo && to >= resFrom;
    });
};

  return { reservations, addReservation, getDisabledDates, isRangeAvailable };
}