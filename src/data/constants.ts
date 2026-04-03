
import { Trek, HiddenGem } from './types';

export const MOCK_TREKS: Trek[] = [
  {
    id: '1',
    name: 'Everest Base Camp',
    region: 'Khumbu',
    days: 14,
    difficulty: 'Hard',
    maxAltitude: 5364,
    description: 'The definitive Himalayan journey. Trek through the Khumbu valley, visit ancient Sherpa monasteries, and stand at the foot of the world\'s highest peak.',
    image: 'https://www.thirdrockadventures.com/blog/the-ultimate-guide-for-everest-base-camp-trek',
    coordinates: { lat: 27.9861, lng: 86.9226 },
    amenities: ['Tea Houses', 'Solar Charging', 'Satellite Wifi'],
    safety: { nearestHospital: 'Pheriche Clinic', policeStation: 'Namche bazaar', emergencyContact: '+977-1-444444' },
    altitudeProfile: [{day: 1, elevation: 2800, label: 'Lukla'}, {day: 10, elevation: 5364, label: 'EBC'}]
  },
  {
    id: '2',
    name: 'Annapurna Circuit',
    region: 'Annapurna',
    days: 16,
    difficulty: 'Hard',
    maxAltitude: 5416,
    description: 'A classic circuit crossing the Thorong La Pass. Diverse scenery from subtropical forests to high alpine desert.',
    image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200',
    coordinates: { lat: 28.5403, lng: 83.9392 },
    amenities: ['Lodges', 'Hot Springs', 'Phone Coverage'],
    safety: { nearestHospital: 'Manang Hospital', policeStation: 'Chame', emergencyContact: '9801122334' },
    altitudeProfile: [{day: 1, elevation: 800, label: 'Besisahar'}, {day: 12, elevation: 5416, label: 'Thorong La'}]
  },
  {
    id: '3',
    name: 'Upper Mustang',
    region: 'Mustang',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3810,
    description: 'The Forbidden Kingdom. Enter a desert landscape of red cliffs, ancient sky caves, and walled cities preserved for centuries.',
    image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1200',
    coordinates: { lat: 29.1121, lng: 83.9458 },
    amenities: ['Homestays', 'Horse Riding', 'Monastery Access'],
    safety: { nearestHospital: 'Lo Manthang Clinic', policeStation: 'Lo Manthang', emergencyContact: '980111222' },
    altitudeProfile: [{day: 1, elevation: 2720, label: 'Jomsom'}, {day: 7, elevation: 3810, label: 'Lo'}]
  },
  {
    id: '4',
    name: 'Tilicho Lake',
    region: 'Annapurna',
    days: 10,
    difficulty: 'Extreme',
    maxAltitude: 4919,
    description: 'Trek to one of the highest lakes in the world. Surreal turquoise waters nestled among jagged glacial peaks.',
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200',
    coordinates: { lat: 28.6853, lng: 83.8547 },
    amenities: ['Basic Tea Houses', 'High Alt Medicine'],
    safety: { nearestHospital: 'Manang Clinic', policeStation: 'Manang', emergencyContact: '984111222' },
    altitudeProfile: [{day: 1, elevation: 800, label: 'Besisahar'}, {day: 8, elevation: 4919, label: 'Lake'}]
  }
];

export const HIDDEN_GEMS: HiddenGem[] = [
  {
    id: 'g1',
    title: 'The Blue Lake of Shey Phoksundo',
    location: 'Dolpa Region',
    author: 'Tenzin R.',
    experience: 'The water isn\'t just blue; it glows. Pure isolation. Found a ridge 2 hours past the main village where the silence is absolute.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    likes: 452,
    date: 'Oct 12, 2024'
  }
];
