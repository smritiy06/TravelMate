// ============================================
// Mock Itinerary Generator
// Deterministic generation based on planner inputs.
// Designed to be replaced with an API call later.
// ============================================

import { getDestinationById } from '../data/destinations.js';
import { generateId } from './storage.js';

// Activity templates per interest
const activityPool = {
  Nature: [
    { name: 'Morning nature walk', duration: '1.5 hours', cost: 0, type: 'Nature' },
    { name: 'Visit botanical garden', duration: '2 hours', cost: 300, type: 'Nature' },
    { name: 'Lake viewpoint visit', duration: '1 hour', cost: 0, type: 'Nature' },
    { name: 'Scenic hike', duration: '3 hours', cost: 200, type: 'Nature' },
    { name: 'Waterfall excursion', duration: '3 hours', cost: 500, type: 'Nature' },
  ],
  'History & Culture': [
    { name: 'Museum visit', duration: '2 hours', cost: 500, type: 'Culture' },
    { name: 'Heritage walking tour', duration: '2.5 hours', cost: 800, type: 'Culture' },
    { name: 'Visit ancient temple/monument', duration: '1.5 hours', cost: 400, type: 'Culture' },
    { name: 'Local craft workshop', duration: '2 hours', cost: 1000, type: 'Culture' },
    { name: 'Historical fort exploration', duration: '2 hours', cost: 500, type: 'Culture' },
  ],
  Adventure: [
    { name: 'Adventure sports session', duration: '2 hours', cost: 2000, type: 'Adventure' },
    { name: 'Trekking excursion', duration: '4 hours', cost: 800, type: 'Adventure' },
    { name: 'Water sports activity', duration: '1.5 hours', cost: 1500, type: 'Adventure' },
    { name: 'Cycling tour', duration: '2.5 hours', cost: 600, type: 'Adventure' },
    { name: 'Rock climbing session', duration: '2 hours', cost: 1200, type: 'Adventure' },
  ],
  Beaches: [
    { name: 'Beach relaxation', duration: '2 hours', cost: 0, type: 'Beaches' },
    { name: 'Beach walk and photography', duration: '1.5 hours', cost: 0, type: 'Beaches' },
    { name: 'Snorkeling session', duration: '2 hours', cost: 1500, type: 'Beaches' },
    { name: 'Sunset at the beach', duration: '1.5 hours', cost: 200, type: 'Beaches' },
    { name: 'Beach shack lunch', duration: '1.5 hours', cost: 800, type: 'Beaches' },
  ],
  Art: [
    { name: 'Art gallery visit', duration: '1.5 hours', cost: 400, type: 'Art' },
    { name: 'Street art walk', duration: '1 hour', cost: 0, type: 'Art' },
    { name: 'Pottery or painting class', duration: '2 hours', cost: 1200, type: 'Art' },
    { name: 'Local artisan market', duration: '1.5 hours', cost: 500, type: 'Art' },
  ],
  Shopping: [
    { name: 'Local market exploration', duration: '2 hours', cost: 2000, type: 'Shopping' },
    { name: 'Souvenir shopping', duration: '1.5 hours', cost: 1500, type: 'Shopping' },
    { name: 'Handicraft bazaar', duration: '2 hours', cost: 2500, type: 'Shopping' },
  ],
  Photography: [
    { name: 'Sunrise photography', duration: '1.5 hours', cost: 0, type: 'Photography' },
    { name: 'Scenic viewpoint photography', duration: '1 hour', cost: 200, type: 'Photography' },
    { name: 'Architecture photography walk', duration: '2 hours', cost: 0, type: 'Photography' },
    { name: 'Golden hour photo session', duration: '1.5 hours', cost: 0, type: 'Photography' },
  ],
  Nightlife: [
    { name: 'Rooftop bar visit', duration: '2 hours', cost: 1500, type: 'Nightlife' },
    { name: 'Live music venue', duration: '2 hours', cost: 1000, type: 'Nightlife' },
    { name: 'Night market', duration: '1.5 hours', cost: 800, type: 'Nightlife' },
  ],
  'Local Experiences': [
    { name: 'Local cooking class', duration: '2.5 hours', cost: 1500, type: 'Local' },
    { name: 'Village walk with local guide', duration: '2 hours', cost: 600, type: 'Local' },
    { name: 'Traditional performance show', duration: '1.5 hours', cost: 800, type: 'Local' },
    { name: 'Local food tasting tour', duration: '2 hours', cost: 1200, type: 'Local' },
  ],
  Relaxation: [
    { name: 'Spa and wellness session', duration: '2 hours', cost: 2500, type: 'Relaxation' },
    { name: 'Yoga / meditation session', duration: '1 hour', cost: 500, type: 'Relaxation' },
    { name: 'Leisure walk in gardens', duration: '1 hour', cost: 0, type: 'Relaxation' },
    { name: 'Café and reading time', duration: '1.5 hours', cost: 400, type: 'Relaxation' },
  ],
};

// Default meals
const meals = {
  breakfast: { name: 'Breakfast', time: '08:30', duration: '45 mins', cost: 400, type: 'Food' },
  lunch: { name: 'Lunch', time: '13:00', duration: '1 hour', cost: 600, type: 'Food' },
  dinner: { name: 'Dinner', time: '20:00', duration: '1.5 hours', cost: 900, type: 'Food' },
};

// Time slots for activities
const timeSlots = ['09:30', '11:00', '14:30', '16:00', '17:30'];
const packedTimeSlots = ['08:00', '09:30', '11:00', '12:00', '14:00', '15:30', '17:00', '18:30'];
const relaxedTimeSlots = ['10:00', '14:30', '16:30'];

function getTimeSlotsForPace(pace) {
  switch (pace) {
    case 'Packed': return packedTimeSlots;
    case 'Relaxed': return relaxedTimeSlots;
    default: return timeSlots;
  }
}

function buildActivitiesForInterests(interests, destination) {
  const pool = [];

  // Add destination-specific attractions first
  if (destination?.topAttractions) {
    destination.topAttractions.forEach(attr => {
      pool.push({
        name: attr.name,
        duration: attr.duration,
        cost: parseCost(attr.cost, destination.avgDailyCost?.currency),
        type: 'Sightseeing',
        description: attr.description,
        isAttraction: true,
      });
    });
  }

  // Add interest-based activities
  const selectedInterests = interests.length > 0 ? interests : ['Nature', 'History & Culture', 'Local Experiences'];
  selectedInterests.forEach(interest => {
    const activities = activityPool[interest] || activityPool['Local Experiences'];
    pool.push(...activities);
  });

  return pool;
}

function parseCost(costStr, currency) {
  if (!costStr || costStr === 'Free' || costStr === 'Varies') return 0;
  const num = parseInt(costStr.replace(/[^0-9]/g, ''), 10);
  return isNaN(num) ? 500 : num;
}

/**
 * Generate a mock itinerary based on trip planning inputs.
 * This function is deterministic and designed to be replaced by an API call later.
 *
 * @param {Object} planData - The planning form data
 * @returns {Object} - Complete trip object with itinerary
 */
export function generateItinerary(planData) {
  const {
    destination: destId,
    duration = 3,
    startDate,
    endDate,
    purpose = 'Vacation',
    interests = [],
    budget,
    pace = 'Balanced',
    transport = 'Not decided',
    existingPlans = [],
    itineraryDetail = 'Day-wise',
  } = planData;

  const destination = getDestinationById(destId);
  const destName = destination?.name || destId;
  const country = destination?.country || '';
  const numDays = parseInt(duration, 10) || 3;

  // Build activity pool
  const activityList = buildActivitiesForInterests(interests, destination);

  // Generate day-by-day itinerary
  const days = [];
  let activityIndex = 0;
  let totalCost = 0;
  const accommodationPerDay = getBudgetAccommodation(budget);
  const transportPerDay = getTransportCost(transport);

  for (let dayNum = 1; dayNum <= numDays; dayNum++) {
    const dayDate = startDate
      ? new Date(new Date(startDate).getTime() + (dayNum - 1) * 86400000).toISOString().split('T')[0]
      : null;

    const slots = getTimeSlotsForPace(pace);
    const dayActivities = [];

    // Check for existing plans on this day
    const dayExistingPlans = existingPlans.filter(p => {
      if (!dayDate || !p.date) return false;
      return p.date === dayDate;
    });

    // Add arrival on day 1
    if (dayNum === 1) {
      dayActivities.push({
        time: '09:00',
        name: `Arrival in ${destName}`,
        duration: '1 hour',
        cost: 0,
        type: 'Travel',
        description: `Arrive and get settled in ${destName}`,
      });
      dayActivities.push({
        time: '10:30',
        name: 'Hotel check-in & freshen up',
        duration: '1 hour',
        cost: 0,
        type: 'Accommodation',
        description: 'Check in to your accommodation and freshen up',
      });
    }

    // Add breakfast (skip day 1 if arriving)
    if (dayNum > 1) {
      dayActivities.push({
        time: meals.breakfast.time,
        ...meals.breakfast,
        description: `Breakfast at a local restaurant in ${destName}`,
      });
    }

    // Add existing plans for this day
    dayExistingPlans.forEach(plan => {
      dayActivities.push({
        time: plan.time || '10:00',
        name: plan.title,
        duration: plan.endTime ? `Until ${plan.endTime}` : '2 hours',
        cost: 0,
        type: 'Personal',
        description: `Your scheduled event: ${plan.title}`,
        isExistingPlan: true,
      });
    });

    // Fill remaining slots with activities
    const availableSlots = dayNum === 1
      ? slots.filter(s => s >= '12:00')
      : slots;

    availableSlots.forEach(slot => {
      // Skip if existing plan covers this time
      const hasConflict = dayExistingPlans.some(p => {
        const planTime = p.time || '10:00';
        const planEnd = p.endTime || addHours(planTime, 2);
        return slot >= planTime && slot <= planEnd;
      });

      if (hasConflict) return;

      if (activityIndex < activityList.length) {
        const activity = activityList[activityIndex % activityList.length];
        dayActivities.push({
          time: slot,
          name: activity.name,
          duration: activity.duration,
          cost: activity.cost,
          type: activity.type,
          description: activity.description || `Enjoy ${activity.name.toLowerCase()} in ${destName}`,
        });
        totalCost += activity.cost;
        activityIndex++;
      }
    });

    // Add lunch
    dayActivities.push({
      time: meals.lunch.time,
      ...meals.lunch,
      description: `Lunch — try local cuisine in ${destName}`,
    });

    // Add dinner
    dayActivities.push({
      time: meals.dinner.time,
      ...meals.dinner,
      description: `Dinner at a recommended restaurant in ${destName}`,
    });

    // Sort by time
    dayActivities.sort((a, b) => a.time.localeCompare(b.time));

    // Add travel time hints between activities
    const activitiesWithTravel = dayActivities.map((act, i) => {
      if (i > 0) {
        return { ...act, travelTime: '10–20 min' };
      }
      return act;
    });

    const dayTitle = getDayTitle(dayNum, numDays, destination, dayExistingPlans);

    days.push({
      day: dayNum,
      date: dayDate,
      title: dayTitle,
      activities: activitiesWithTravel,
    });

    totalCost += accommodationPerDay + transportPerDay + meals.breakfast.cost + meals.lunch.cost + meals.dinner.cost;
  }

  // Calculate budget breakdown
  const budgetBreakdown = {
    accommodation: accommodationPerDay * numDays,
    transport: transportPerDay * numDays,
    activities: Math.round(totalCost * 0.4),
    food: (meals.breakfast.cost + meals.lunch.cost + meals.dinner.cost) * numDays,
    miscellaneous: Math.round(totalCost * 0.1),
  };
  budgetBreakdown.total =
    budgetBreakdown.accommodation +
    budgetBreakdown.transport +
    budgetBreakdown.activities +
    budgetBreakdown.food +
    budgetBreakdown.miscellaneous;

  return {
    id: generateId(),
    destination: destId,
    destinationName: destName,
    country,
    startDate,
    endDate,
    duration: numDays,
    purpose,
    interests,
    budget,
    pace,
    transport,
    existingPlans,
    itineraryDetail,
    itinerary: days,
    budgetBreakdown,
    highlights: destination?.highlights || [],
    image: destination?.image || '',
    createdAt: new Date().toISOString(),
  };
}

function getBudgetAccommodation(budget) {
  if (!budget?.range) return 2500;
  const map = {
    '₹10k–₹25k': 1500,
    '₹25k–₹50k': 2500,
    '₹50k–₹1L': 5000,
    '₹1L+': 10000,
    'Flexible': 3000,
  };
  return map[budget.range] || 2500;
}

function getTransportCost(transport) {
  const map = {
    'Personal vehicle': 500,
    'Cab': 1500,
    'Public transport': 300,
    'Walking': 0,
    'Rental': 1200,
    'Mixed': 800,
    'Not decided': 800,
  };
  return map[transport] || 800;
}

function getDayTitle(dayNum, totalDays, destination, existingPlans) {
  if (existingPlans.length > 0) {
    return existingPlans[0].title;
  }
  if (dayNum === 1) return 'Arrival & Exploration';
  if (dayNum === totalDays) return 'Last Day & Departure';

  const titles = [
    'Discovery & Heritage',
    'Culture & Cuisine',
    'Adventure & Nature',
    'Hidden Gems',
    'Local Flavours',
    'Scenic Exploration',
    'Leisure & Shopping',
  ];
  return titles[(dayNum - 2) % titles.length];
}

function addHours(timeStr, hours) {
  const [h, m] = timeStr.split(':').map(Number);
  const newH = h + hours;
  return `${String(newH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
