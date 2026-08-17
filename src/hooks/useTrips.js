import { useState, useCallback, useEffect } from 'react';
import { getTrips, getTripById, saveTrip, deleteTrip, duplicateTrip } from '../utils/storage.js';

export function useTrips() {
  const [trips, setTrips] = useState(() => getTrips());

  useEffect(() => {
    setTrips(getTrips());
  }, []);

  const addTrip = useCallback((trip) => {
    saveTrip(trip);
    setTrips(getTrips());
    return trip;
  }, []);

  const removeTrip = useCallback((id) => {
    deleteTrip(id);
    setTrips(getTrips());
  }, []);

  const copyTrip = useCallback((id) => {
    const newTrip = duplicateTrip(id);
    setTrips(getTrips());
    return newTrip;
  }, []);

  const getTrip = useCallback((id) => {
    return getTripById(id);
  }, []);

  const updateTrip = useCallback((trip) => {
    saveTrip(trip);
    setTrips(getTrips());
  }, []);

  return { trips, addTrip, removeTrip, copyTrip, getTrip, updateTrip };
}
