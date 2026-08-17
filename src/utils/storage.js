// ============================================
// localStorage abstraction for trips and saved items
// Structured so it can be replaced with API calls later
// ============================================

const TRIPS_KEY = 'travelmate_trips';
const SAVED_KEY = 'travelmate_saved';

// --- Trips ---

export function getTrips() {
  try {
    const data = localStorage.getItem(TRIPS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getTripById(id) {
  const trips = getTrips();
  return trips.find(t => t.id === id) || null;
}

export function saveTrip(trip) {
  const trips = getTrips();
  const existingIndex = trips.findIndex(t => t.id === trip.id);
  if (existingIndex >= 0) {
    trips[existingIndex] = { ...trip, updatedAt: new Date().toISOString() };
  } else {
    trips.push({ ...trip, createdAt: new Date().toISOString() });
  }
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  return trip;
}

export function deleteTrip(id) {
  const trips = getTrips().filter(t => t.id !== id);
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
}

export function duplicateTrip(id) {
  const trip = getTripById(id);
  if (!trip) return null;
  const newTrip = {
    ...trip,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: undefined,
  };
  const trips = getTrips();
  trips.push(newTrip);
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  return newTrip;
}

// --- Saved Items (destinations, attractions, experiences) ---

export function getSavedItems() {
  try {
    const data = localStorage.getItem(SAVED_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveItem(item) {
  const items = getSavedItems();
  // Avoid duplicates by type + id
  const exists = items.some(i => i.id === item.id && i.type === item.type);
  if (!exists) {
    items.push({ ...item, savedAt: new Date().toISOString() });
    localStorage.setItem(SAVED_KEY, JSON.stringify(items));
  }
  return items;
}

export function removeSavedItem(id, type) {
  const items = getSavedItems().filter(i => !(i.id === id && i.type === type));
  localStorage.setItem(SAVED_KEY, JSON.stringify(items));
  return items;
}

export function isItemSaved(id, type) {
  return getSavedItems().some(i => i.id === id && i.type === type);
}

// --- Helpers ---

export function generateId() {
  return `trip-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
