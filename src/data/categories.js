export const categories = [
  {
    id: 'nature',
    name: 'Nature',
    description: 'Mountains, forests, and the great outdoors',
    icon: 'Trees',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
  },
  {
    id: 'culture',
    name: 'Culture',
    description: 'Temples, traditions, and local heritage',
    icon: 'Landmark',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
  },
  {
    id: 'adventure',
    name: 'Adventure',
    description: 'Thrills, treks, and adrenaline rushes',
    icon: 'Mountain',
    image: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&q=80',
  },
  {
    id: 'beaches',
    name: 'Beaches',
    description: 'Sun, surf, and sandy shores',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
  },
  {
    id: 'heritage',
    name: 'Heritage',
    description: 'Forts, palaces, and ancient wonders',
    icon: 'Castle',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80',
  },
  {
    id: 'city-life',
    name: 'City Life',
    description: 'Skylines, nightlife, and urban energy',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&q=80',
  },
  {
    id: 'relaxation',
    name: 'Relaxation',
    description: 'Spas, retreats, and peaceful escapes',
    icon: 'Flower2',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6e?w=600&q=80',
  },
  {
    id: 'photography',
    name: 'Photography',
    description: 'Picture-perfect places and golden hours',
    icon: 'Camera',
    image: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=600&q=80',
  },
];

export function getCategoryById(id) {
  return categories.find(c => c.id === id) || null;
}
