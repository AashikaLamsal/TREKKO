import { Trek, HiddenGem } from '../types';

export const MOCK_TREKS: Trek[] = [
  {
    id: '1',
    name: 'Everest Base Camp Trek',
    region: 'Khumbu',
    days: 16,
    difficulty: 'Hard',
    maxAltitude: 4805,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 16-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 28.1408, lng: 83.3411 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 3844, label: 'Acclimatization' },
      { day: 16, elevation: 4805, label: 'Destination' }
    ]
  },
  {
    id: '2',
    name: 'Everest Three Passes Trek',
    region: 'Khumbu',
    days: 17,
    difficulty: 'Hard',
    maxAltitude: 5383,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 17-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 27.8698, lng: 83.2673 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4306, label: 'Acclimatization' },
      { day: 17, elevation: 5383, label: 'Destination' }
    ]
  },
  {
    id: '3',
    name: 'Gokyo Lakes Trek',
    region: 'Khumbu',
    days: 11,
    difficulty: 'Moderate',
    maxAltitude: 3882,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 11-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 28.497, lng: 84.2481 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3105, label: 'Acclimatization' },
      { day: 11, elevation: 3882, label: 'Destination' }
    ]
  },
  {
    id: '4',
    name: 'Gokyo Ri Trek',
    region: 'Khumbu',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 3725,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 28.587, lng: 84.4038 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 2980, label: 'Acclimatization' },
      { day: 9, elevation: 3725, label: 'Destination' }
    ]
  },
  {
    id: '5',
    name: 'Cho La Pass Trek',
    region: 'Khumbu',
    days: 13,
    difficulty: 'Hard',
    maxAltitude: 5302,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 28.7104, lng: 84.5118 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 4241, label: 'Acclimatization' },
      { day: 13, elevation: 5302, label: 'Destination' }
    ]
  },
  {
    id: '6',
    name: 'Renjo La Pass Trek',
    region: 'Khumbu',
    days: 14,
    difficulty: 'Hard',
    maxAltitude: 4998,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 14-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 28.2448, lng: 84.6131 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3998, label: 'Acclimatization' },
      { day: 14, elevation: 4998, label: 'Destination' }
    ]
  },
  {
    id: '7',
    name: 'Everest View Trek',
    region: 'Khumbu',
    days: 7,
    difficulty: 'Easy',
    maxAltitude: 2564,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.6583, lng: 84.8304 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 2051, label: 'Acclimatization' },
      { day: 7, elevation: 2564, label: 'Destination' }
    ]
  },
  {
    id: '8',
    name: 'Pikey Peak Trek',
    region: 'Khumbu',
    days: 16,
    difficulty: 'Extreme',
    maxAltitude: 6015,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 16-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 28.3711, lng: 84.4016 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4812, label: 'Acclimatization' },
      { day: 16, elevation: 6015, label: 'Destination' }
    ]
  },
  {
    id: '9',
    name: 'Everest Panorama Trek',
    region: 'Khumbu',
    days: 5,
    difficulty: 'Easy',
    maxAltitude: 3308,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 5-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 28.1006, lng: 84.9887 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 2646, label: 'Acclimatization' },
      { day: 5, elevation: 3308, label: 'Destination' }
    ]
  },
  {
    id: '10',
    name: 'Everest Luxury Trek',
    region: 'Khumbu',
    days: 13,
    difficulty: 'Moderate',
    maxAltitude: 4179,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 28.3961, lng: 83.7008 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3343, label: 'Acclimatization' },
      { day: 13, elevation: 4179, label: 'Destination' }
    ]
  },
  {
    id: '11',
    name: 'Everest Heli Trek',
    region: 'Khumbu',
    days: 7,
    difficulty: 'Moderate',
    maxAltitude: 4033,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 27.4199, lng: 84.0518 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 3226, label: 'Acclimatization' },
      { day: 7, elevation: 4033, label: 'Destination' }
    ]
  },
  {
    id: '12',
    name: 'Everest Base Camp via Gokyo Trek',
    region: 'Khumbu',
    days: 17,
    difficulty: 'Hard',
    maxAltitude: 5037,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 17-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.0939, lng: 84.2951 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4029, label: 'Acclimatization' },
      { day: 17, elevation: 5037, label: 'Destination' }
    ]
  },
  {
    id: '13',
    name: 'Everest Base Camp via Jiri Trek',
    region: 'Khumbu',
    days: 14,
    difficulty: 'Hard',
    maxAltitude: 5102,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 14-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 27.4231, lng: 84.7525 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 4081, label: 'Acclimatization' },
      { day: 14, elevation: 5102, label: 'Destination' }
    ]
  },
  {
    id: '14',
    name: 'Everest High Passes Trek',
    region: 'Khumbu',
    days: 19,
    difficulty: 'Hard',
    maxAltitude: 5432,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 19-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 28.2659, lng: 83.0569 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 9, elevation: 4345, label: 'Acclimatization' },
      { day: 19, elevation: 5432, label: 'Destination' }
    ]
  },
  {
    id: '15',
    name: 'Island Peak Trek',
    region: 'Khumbu',
    days: 16,
    difficulty: 'Extreme',
    maxAltitude: 5685,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 16-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 27.7694, lng: 83.1493 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4548, label: 'Acclimatization' },
      { day: 16, elevation: 5685, label: 'Destination' }
    ]
  },
  {
    id: '16',
    name: 'Mera Peak Trek',
    region: 'Khumbu',
    days: 18,
    difficulty: 'Extreme',
    maxAltitude: 5915,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 18-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 28.3223, lng: 84.6868 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 9, elevation: 4732, label: 'Acclimatization' },
      { day: 18, elevation: 5915, label: 'Destination' }
    ]
  },
  {
    id: '17',
    name: 'Ama Dablam Base Camp Trek',
    region: 'Khumbu',
    days: 15,
    difficulty: 'Hard',
    maxAltitude: 4927,
    description: 'An amazing journey through the Khumbu region, featuring breathtaking mountain views and unique cultural experiences. This 15-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.7316, lng: 84.2182 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Khumbu Clinic',
      policeStation: 'Khumbu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3941, label: 'Acclimatization' },
      { day: 15, elevation: 4927, label: 'Destination' }
    ]
  },
  {
    id: '18',
    name: 'Annapurna Circuit Trek',
    region: 'Annapurna',
    days: 16,
    difficulty: 'Hard',
    maxAltitude: 5257,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 16-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 27.9898, lng: 84.4039 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4205, label: 'Acclimatization' },
      { day: 16, elevation: 5257, label: 'Destination' }
    ]
  },
  {
    id: '19',
    name: 'Annapurna Base Camp Trek',
    region: 'Annapurna',
    days: 17,
    difficulty: 'Hard',
    maxAltitude: 5036,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 17-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.1637, lng: 84.1684 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 4028, label: 'Acclimatization' },
      { day: 17, elevation: 5036, label: 'Destination' }
    ]
  },
  {
    id: '20',
    name: 'Ghorepani Poon Hill Trek',
    region: 'Annapurna',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 4009,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 27.5277, lng: 83.7908 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3207, label: 'Acclimatization' },
      { day: 9, elevation: 4009, label: 'Destination' }
    ]
  },
  {
    id: '21',
    name: 'Mardi Himal Trek',
    region: 'Annapurna',
    days: 7,
    difficulty: 'Moderate',
    maxAltitude: 3962,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 28.4854, lng: 83.7863 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 3169, label: 'Acclimatization' },
      { day: 7, elevation: 3962, label: 'Destination' }
    ]
  },
  {
    id: '22',
    name: 'Khopra Ridge Trek',
    region: 'Annapurna',
    days: 13,
    difficulty: 'Moderate',
    maxAltitude: 3999,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 28.5968, lng: 84.1365 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3199, label: 'Acclimatization' },
      { day: 13, elevation: 3999, label: 'Destination' }
    ]
  },
  {
    id: '23',
    name: 'Mohare Danda Trek',
    region: 'Annapurna',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 3777,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 27.3771, lng: 84.8178 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3021, label: 'Acclimatization' },
      { day: 10, elevation: 3777, label: 'Destination' }
    ]
  },
  {
    id: '24',
    name: 'Tilicho Lake Trek',
    region: 'Annapurna',
    days: 13,
    difficulty: 'Moderate',
    maxAltitude: 3699,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.533, lng: 83.6476 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 2959, label: 'Acclimatization' },
      { day: 13, elevation: 3699, label: 'Destination' }
    ]
  },
  {
    id: '25',
    name: 'Nar Phu Valley Trek',
    region: 'Annapurna',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 4043,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 28.1492, lng: 83.09 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3234, label: 'Acclimatization' },
      { day: 10, elevation: 4043, label: 'Destination' }
    ]
  },
  {
    id: '26',
    name: 'Jomsom Muktinath Trek',
    region: 'Annapurna',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 4293,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 27.3883, lng: 84.2884 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3434, label: 'Acclimatization' },
      { day: 8, elevation: 4293, label: 'Destination' }
    ]
  },
  {
    id: '27',
    name: 'Upper Mustang Trek',
    region: 'Annapurna',
    days: 13,
    difficulty: 'Moderate',
    maxAltitude: 4083,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 28.3602, lng: 83.2498 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3266, label: 'Acclimatization' },
      { day: 13, elevation: 4083, label: 'Destination' }
    ]
  },
  {
    id: '28',
    name: 'Lower Mustang Trek',
    region: 'Annapurna',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3797,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 27.4966, lng: 83.0968 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3037, label: 'Acclimatization' },
      { day: 12, elevation: 3797, label: 'Destination' }
    ]
  },
  {
    id: '29',
    name: 'Annapurna Sanctuary Trek',
    region: 'Annapurna',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3974,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.7955, lng: 83.406 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3179, label: 'Acclimatization' },
      { day: 12, elevation: 3974, label: 'Destination' }
    ]
  },
  {
    id: '30',
    name: 'Royal Trek',
    region: 'Annapurna',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3874,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 28.562, lng: 83.7551 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3099, label: 'Acclimatization' },
      { day: 12, elevation: 3874, label: 'Destination' }
    ]
  },
  {
    id: '31',
    name: 'Sikles Trek',
    region: 'Annapurna',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 4471,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.2714, lng: 84.0642 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3576, label: 'Acclimatization' },
      { day: 8, elevation: 4471, label: 'Destination' }
    ]
  },
  {
    id: '32',
    name: 'Kapuche Lake Trek',
    region: 'Annapurna',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 3978,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 27.6611, lng: 83.0726 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3182, label: 'Acclimatization' },
      { day: 9, elevation: 3978, label: 'Destination' }
    ]
  },
  {
    id: '33',
    name: 'Dhaulagiri Circuit Trek',
    region: 'Annapurna',
    days: 18,
    difficulty: 'Hard',
    maxAltitude: 5102,
    description: 'An amazing journey through the Annapurna region, featuring breathtaking mountain views and unique cultural experiences. This 18-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 27.6836, lng: 83.1948 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Annapurna Clinic',
      policeStation: 'Annapurna Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 9, elevation: 4081, label: 'Acclimatization' },
      { day: 18, elevation: 5102, label: 'Destination' }
    ]
  },
  {
    id: '34',
    name: 'Langtang Valley Trek',
    region: 'Langtang',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 4289,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 27.7487, lng: 83.3254 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3431, label: 'Acclimatization' },
      { day: 10, elevation: 4289, label: 'Destination' }
    ]
  },
  {
    id: '35',
    name: 'Gosaikunda Trek',
    region: 'Langtang',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 3646,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 28.6819, lng: 83.8703 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 2916, label: 'Acclimatization' },
      { day: 9, elevation: 3646, label: 'Destination' }
    ]
  },
  {
    id: '36',
    name: 'Helambu Trek',
    region: 'Langtang',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 4431,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.0135, lng: 84.3033 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3544, label: 'Acclimatization' },
      { day: 8, elevation: 4431, label: 'Destination' }
    ]
  },
  {
    id: '37',
    name: 'Tamang Heritage Trek',
    region: 'Langtang',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 3753,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 28.6638, lng: 83.8235 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3002, label: 'Acclimatization' },
      { day: 8, elevation: 3753, label: 'Destination' }
    ]
  },
  {
    id: '38',
    name: 'Langtang Gosaikunda Trek',
    region: 'Langtang',
    days: 11,
    difficulty: 'Moderate',
    maxAltitude: 3739,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 11-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 28.0037, lng: 84.1984 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 2991, label: 'Acclimatization' },
      { day: 11, elevation: 3739, label: 'Destination' }
    ]
  },
  {
    id: '39',
    name: 'Ganjala Pass Trek',
    region: 'Langtang',
    days: 15,
    difficulty: 'Hard',
    maxAltitude: 4834,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 15-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 28.6707, lng: 84.8033 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3867, label: 'Acclimatization' },
      { day: 15, elevation: 4834, label: 'Destination' }
    ]
  },
  {
    id: '40',
    name: 'Langtang Circuit Trek',
    region: 'Langtang',
    days: 19,
    difficulty: 'Hard',
    maxAltitude: 4777,
    description: 'An amazing journey through the Langtang region, featuring breathtaking mountain views and unique cultural experiences. This 19-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 27.3416, lng: 84.7736 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Langtang Clinic',
      policeStation: 'Langtang Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 9, elevation: 3821, label: 'Acclimatization' },
      { day: 19, elevation: 4777, label: 'Destination' }
    ]
  },
  {
    id: '41',
    name: 'Manaslu Circuit Trek',
    region: 'Manaslu',
    days: 14,
    difficulty: 'Hard',
    maxAltitude: 4683,
    description: 'An amazing journey through the Manaslu region, featuring breathtaking mountain views and unique cultural experiences. This 14-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.3006, lng: 84.0978 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Manaslu Clinic',
      policeStation: 'Manaslu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3746, label: 'Acclimatization' },
      { day: 14, elevation: 4683, label: 'Destination' }
    ]
  },
  {
    id: '42',
    name: 'Tsum Valley Trek',
    region: 'Manaslu',
    days: 13,
    difficulty: 'Moderate',
    maxAltitude: 4008,
    description: 'An amazing journey through the Manaslu region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 28.2257, lng: 83.5905 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Manaslu Clinic',
      policeStation: 'Manaslu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3206, label: 'Acclimatization' },
      { day: 13, elevation: 4008, label: 'Destination' }
    ]
  },
  {
    id: '43',
    name: 'Manaslu Base Camp Trek',
    region: 'Manaslu',
    days: 12,
    difficulty: 'Hard',
    maxAltitude: 5459,
    description: 'An amazing journey through the Manaslu region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.0764, lng: 83.0009 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Manaslu Clinic',
      policeStation: 'Manaslu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 4367, label: 'Acclimatization' },
      { day: 12, elevation: 5459, label: 'Destination' }
    ]
  },
  {
    id: '44',
    name: 'Manaslu Tsum Valley Trek',
    region: 'Manaslu',
    days: 11,
    difficulty: 'Moderate',
    maxAltitude: 3911,
    description: 'An amazing journey through the Manaslu region, featuring breathtaking mountain views and unique cultural experiences. This 11-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 27.5275, lng: 83.1301 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Manaslu Clinic',
      policeStation: 'Manaslu Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3128, label: 'Acclimatization' },
      { day: 11, elevation: 3911, label: 'Destination' }
    ]
  },
  {
    id: '45',
    name: 'Kanchenjunga Base Camp Trek',
    region: 'Kanchenjunga',
    days: 16,
    difficulty: 'Hard',
    maxAltitude: 4862,
    description: 'An amazing journey through the Kanchenjunga region, featuring breathtaking mountain views and unique cultural experiences. This 16-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 28.5219, lng: 83.3223 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Kanchenjunga Clinic',
      policeStation: 'Kanchenjunga Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 8, elevation: 3889, label: 'Acclimatization' },
      { day: 16, elevation: 4862, label: 'Destination' }
    ]
  },
  {
    id: '46',
    name: 'Kanchenjunga Circuit Trek',
    region: 'Kanchenjunga',
    days: 14,
    difficulty: 'Hard',
    maxAltitude: 4678,
    description: 'An amazing journey through the Kanchenjunga region, featuring breathtaking mountain views and unique cultural experiences. This 14-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 28.6626, lng: 83.4684 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Kanchenjunga Clinic',
      policeStation: 'Kanchenjunga Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3742, label: 'Acclimatization' },
      { day: 14, elevation: 4678, label: 'Destination' }
    ]
  },
  {
    id: '47',
    name: 'Makalu Base Camp Trek',
    region: 'Kanchenjunga',
    days: 15,
    difficulty: 'Hard',
    maxAltitude: 4614,
    description: 'An amazing journey through the Kanchenjunga region, featuring breathtaking mountain views and unique cultural experiences. This 15-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 27.4317, lng: 83.2066 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Kanchenjunga Clinic',
      policeStation: 'Kanchenjunga Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3691, label: 'Acclimatization' },
      { day: 15, elevation: 4614, label: 'Destination' }
    ]
  },
  {
    id: '48',
    name: 'Arun Valley Trek',
    region: 'Kanchenjunga',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 4200,
    description: 'An amazing journey through the Kanchenjunga region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.0667, lng: 84.1998 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Kanchenjunga Clinic',
      policeStation: 'Kanchenjunga Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3360, label: 'Acclimatization' },
      { day: 10, elevation: 4200, label: 'Destination' }
    ]
  },
  {
    id: '49',
    name: 'Milke Danda Trek',
    region: 'Kanchenjunga',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 3895,
    description: 'An amazing journey through the Kanchenjunga region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 28.393, lng: 84.834 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Kanchenjunga Clinic',
      policeStation: 'Kanchenjunga Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3116, label: 'Acclimatization' },
      { day: 10, elevation: 3895, label: 'Destination' }
    ]
  },
  {
    id: '50',
    name: 'Upper Dolpo Trek',
    region: 'Dolpo',
    days: 11,
    difficulty: 'Moderate',
    maxAltitude: 4342,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 11-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 28.5353, lng: 83.6215 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3473, label: 'Acclimatization' },
      { day: 11, elevation: 4342, label: 'Destination' }
    ]
  },
  {
    id: '51',
    name: 'Lower Dolpo Trek',
    region: 'Dolpo',
    days: 7,
    difficulty: 'Moderate',
    maxAltitude: 3566,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 27.9911, lng: 84.8147 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 2852, label: 'Acclimatization' },
      { day: 7, elevation: 3566, label: 'Destination' }
    ]
  },
  {
    id: '52',
    name: 'Dolpo Circuit Trek',
    region: 'Dolpo',
    days: 13,
    difficulty: 'Hard',
    maxAltitude: 4987,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 13-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 27.9913, lng: 83.302 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3989, label: 'Acclimatization' },
      { day: 13, elevation: 4987, label: 'Destination' }
    ]
  },
  {
    id: '53',
    name: 'Shey Phoksundo Trek',
    region: 'Dolpo',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 3924,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.752, lng: 83.7436 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3139, label: 'Acclimatization' },
      { day: 9, elevation: 3924, label: 'Destination' }
    ]
  },
  {
    id: '54',
    name: 'Rara Lake Trek',
    region: 'Dolpo',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 3775,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 27.3004, lng: 83.2954 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3020, label: 'Acclimatization' },
      { day: 8, elevation: 3775, label: 'Destination' }
    ]
  },
  {
    id: '55',
    name: 'Rara Dolpo Trek',
    region: 'Dolpo',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 3635,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.0578, lng: 83.2907 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 2908, label: 'Acclimatization' },
      { day: 8, elevation: 3635, label: 'Destination' }
    ]
  },
  {
    id: '56',
    name: 'Humla Limi Valley Trek',
    region: 'Dolpo',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3774,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 27.5593, lng: 84.3618 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3019, label: 'Acclimatization' },
      { day: 12, elevation: 3774, label: 'Destination' }
    ]
  },
  {
    id: '57',
    name: 'Api Saipal Trek',
    region: 'Dolpo',
    days: 11,
    difficulty: 'Moderate',
    maxAltitude: 3613,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 11-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 28.595, lng: 83.7034 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 2890, label: 'Acclimatization' },
      { day: 11, elevation: 3613, label: 'Destination' }
    ]
  },
  {
    id: '58',
    name: 'Saipal Base Camp Trek',
    region: 'Dolpo',
    days: 15,
    difficulty: 'Hard',
    maxAltitude: 4709,
    description: 'An amazing journey through the Dolpo region, featuring breathtaking mountain views and unique cultural experiences. This 15-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 28.3435, lng: 84.1355 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Dolpo Clinic',
      policeStation: 'Dolpo Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 7, elevation: 3767, label: 'Acclimatization' },
      { day: 15, elevation: 4709, label: 'Destination' }
    ]
  },
  {
    id: '59',
    name: 'Rolwaling Valley Trek',
    region: 'Remote',
    days: 12,
    difficulty: 'Moderate',
    maxAltitude: 3755,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 28.3273, lng: 84.2983 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3004, label: 'Acclimatization' },
      { day: 12, elevation: 3755, label: 'Destination' }
    ]
  },
  {
    id: '60',
    name: 'Tashi Lapcha Pass Trek',
    region: 'Remote',
    days: 12,
    difficulty: 'Hard',
    maxAltitude: 4567,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 12-day trek is considered hard.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.0151, lng: 84.1119 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 6, elevation: 3653, label: 'Acclimatization' },
      { day: 12, elevation: 4567, label: 'Destination' }
    ]
  },
  {
    id: '61',
    name: 'Panch Pokhari Trek',
    region: 'Remote',
    days: 7,
    difficulty: 'Moderate',
    maxAltitude: 4219,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 27.4807, lng: 83.1871 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 3375, label: 'Acclimatization' },
      { day: 7, elevation: 4219, label: 'Destination' }
    ]
  },
  {
    id: '62',
    name: 'Dudh Kunda Trek',
    region: 'Remote',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 3984,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 27.9866, lng: 84.5964 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3187, label: 'Acclimatization' },
      { day: 8, elevation: 3984, label: 'Destination' }
    ]
  },
  {
    id: '63',
    name: 'Ruby Valley Trek',
    region: 'Remote',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 3677,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 28.6903, lng: 84.0823 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 2941, label: 'Acclimatization' },
      { day: 9, elevation: 3677, label: 'Destination' }
    ]
  },
  {
    id: '64',
    name: 'Ganesh Himal Trek',
    region: 'Remote',
    days: 10,
    difficulty: 'Moderate',
    maxAltitude: 4132,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 10-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 28.1325, lng: 84.0324 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 5, elevation: 3305, label: 'Acclimatization' },
      { day: 10, elevation: 4132, label: 'Destination' }
    ]
  },
  {
    id: '65',
    name: 'Ganesh Himal Ruby Valley Trek',
    region: 'Remote',
    days: 9,
    difficulty: 'Moderate',
    maxAltitude: 4461,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 9-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.389, lng: 83.099 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 3568, label: 'Acclimatization' },
      { day: 9, elevation: 4461, label: 'Destination' }
    ]
  },
  {
    id: '66',
    name: 'Makalu Arun Valley Trek',
    region: 'Remote',
    days: 8,
    difficulty: 'Moderate',
    maxAltitude: 3687,
    description: 'An amazing journey through the Remote region, featuring breathtaking mountain views and unique cultural experiences. This 8-day trek is considered moderate.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 28.174, lng: 83.2748 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Remote Clinic',
      policeStation: 'Remote Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 4, elevation: 2949, label: 'Acclimatization' },
      { day: 8, elevation: 3687, label: 'Destination' }
    ]
  },
  {
    id: '67',
    name: 'Nagarkot Trek',
    region: 'Cultural',
    days: 6,
    difficulty: 'Easy',
    maxAltitude: 3440,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 6-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.7064, lng: 84.4187 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 2752, label: 'Acclimatization' },
      { day: 6, elevation: 3440, label: 'Destination' }
    ]
  },
  {
    id: '68',
    name: 'Chisapani Nagarkot Trek',
    region: 'Cultural',
    days: 4,
    difficulty: 'Easy',
    maxAltitude: 3157,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 4-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1549615555-5231c51db3f4?q=80&w=1000',
    coordinates: { lat: 27.9624, lng: 84.0871 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 2525, label: 'Acclimatization' },
      { day: 4, elevation: 3157, label: 'Destination' }
    ]
  },
  {
    id: '69',
    name: 'Dhampus Trek',
    region: 'Cultural',
    days: 3,
    difficulty: 'Easy',
    maxAltitude: 2368,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 3-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1563725624796-03f44358ceaf?q=80&w=1000',
    coordinates: { lat: 28.1722, lng: 83.9059 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 1894, label: 'Acclimatization' },
      { day: 3, elevation: 2368, label: 'Destination' }
    ]
  },
  {
    id: '70',
    name: 'Australian Camp Trek',
    region: 'Cultural',
    days: 5,
    difficulty: 'Easy',
    maxAltitude: 3412,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 5-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    coordinates: { lat: 27.3357, lng: 84.3828 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 2729, label: 'Acclimatization' },
      { day: 5, elevation: 3412, label: 'Destination' }
    ]
  },
  {
    id: '71',
    name: 'Sarangkot Trek',
    region: 'Cultural',
    days: 6,
    difficulty: 'Easy',
    maxAltitude: 2317,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 6-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    coordinates: { lat: 27.904, lng: 84.9995 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 1853, label: 'Acclimatization' },
      { day: 6, elevation: 2317, label: 'Destination' }
    ]
  },
  {
    id: '72',
    name: 'Ghale Gaun Trek',
    region: 'Cultural',
    days: 7,
    difficulty: 'Easy',
    maxAltitude: 2552,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000',
    coordinates: { lat: 28.5963, lng: 83.9677 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 2041, label: 'Acclimatization' },
      { day: 7, elevation: 2552, label: 'Destination' }
    ]
  },
  {
    id: '73',
    name: 'Bandipur Trek',
    region: 'Cultural',
    days: 7,
    difficulty: 'Easy',
    maxAltitude: 2931,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1585145892520-20516773323f?q=80&w=1000',
    coordinates: { lat: 28.5527, lng: 84.1242 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 2344, label: 'Acclimatization' },
      { day: 7, elevation: 2931, label: 'Destination' }
    ]
  },
  {
    id: '74',
    name: 'Ilam Tea Garden Trek',
    region: 'Cultural',
    days: 7,
    difficulty: 'Easy',
    maxAltitude: 2258,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 7-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000',
    coordinates: { lat: 28.5141, lng: 84.4558 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 3, elevation: 1806, label: 'Acclimatization' },
      { day: 7, elevation: 2258, label: 'Destination' }
    ]
  },
  {
    id: '75',
    name: 'Balthali Village Trek',
    region: 'Cultural',
    days: 3,
    difficulty: 'Easy',
    maxAltitude: 2166,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 3-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000',
    coordinates: { lat: 27.4286, lng: 84.9432 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 1732, label: 'Acclimatization' },
      { day: 3, elevation: 2166, label: 'Destination' }
    ]
  },
  {
    id: '76',
    name: 'Chitwan Chepang Hill Trail',
    region: 'Cultural',
    days: 3,
    difficulty: 'Easy',
    maxAltitude: 3310,
    description: 'An amazing journey through the Cultural region, featuring breathtaking mountain views and unique cultural experiences. This 3-day trek is considered easy.',
    image: 'https://images.unsplash.com/photo-1582035272993-8dbd982b6be3?q=80&w=1000',
    coordinates: { lat: 28.6014, lng: 83.9649 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'Cultural Clinic',
      policeStation: 'Cultural Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 2, elevation: 2648, label: 'Acclimatization' },
      { day: 3, elevation: 3310, label: 'Destination' }
    ]
  },
  {
    id: '77',
    name: 'Great Himalayan Trail',
    region: 'GHT',
    days: 120,
    difficulty: 'Extreme',
    maxAltitude: 6000,
    description: 'An amazing journey through the GHT region, featuring breathtaking mountain views and unique cultural experiences. This 120-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1512101176959-c55d045bf9f2?q=80&w=1000',
    coordinates: { lat: 27.4298, lng: 84.7793 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'GHT Clinic',
      policeStation: 'GHT Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 60, elevation: 4800, label: 'Acclimatization' },
      { day: 120, elevation: 6000, label: 'Destination' }
    ]
  },
  {
    id: '78',
    name: 'High Route GHT Trek',
    region: 'GHT',
    days: 120,
    difficulty: 'Extreme',
    maxAltitude: 6000,
    description: 'An amazing journey through the GHT region, featuring breathtaking mountain views and unique cultural experiences. This 120-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1596702755294-82a93ffb25ec?q=80&w=1000',
    coordinates: { lat: 28.4109, lng: 83.2809 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'GHT Clinic',
      policeStation: 'GHT Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 60, elevation: 4800, label: 'Acclimatization' },
      { day: 120, elevation: 6000, label: 'Destination' }
    ]
  },
  {
    id: '79',
    name: 'Low Route GHT Trek',
    region: 'GHT',
    days: 120,
    difficulty: 'Extreme',
    maxAltitude: 6000,
    description: 'An amazing journey through the GHT region, featuring breathtaking mountain views and unique cultural experiences. This 120-day trek is considered extreme.',
    image: 'https://images.unsplash.com/photo-1594924765792-62bdae123fc4?q=80&w=1000',
    coordinates: { lat: 28.2563, lng: 83.9605 },
    amenities: ['Tea Houses', 'Local Food'],
    safety: {
      nearestHospital: 'GHT Clinic',
      policeStation: 'GHT Post',
      emergencyContact: '+977-1-444444'
    },
    altitudeProfile: [
      { day: 1, elevation: 1500, label: 'Start' },
      { day: 60, elevation: 4800, label: 'Acclimatization' },
      { day: 120, elevation: 6000, label: 'Destination' }
    ]
  }
];

export const HIDDEN_GEMS: HiddenGem[] = [
  {
    id: 'g1',
    title: 'The Blue Lake of Shey Phoksundo',
    location: 'Dolpa Region',
    author: 'Tenzin R.',
    experience: 'I found a small ridge 2 hours past the main village. The water isn\'t just blue; it glows. No tourists, just the sound of the wind.',
    image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1000',
    likes: 124,
    date: 'Oct 12, 2024',
    comments: [],
    status: 'Approved'
  },
  {
    id: 'g2',
    title: 'Hidden Waterfall in Panchpokhari',
    location: 'Sindhupalchowk',
    author: 'Suman K.',
    experience: 'If you take the left trail before the third lake, there\'s a 50ft waterfall that isn\'t on any map. Great for a quick cold dip!',
    image: 'https://images.unsplash.com/photo-1583808325332-9c3f9f911a3b?q=80&w=1000',
    likes: 89,
    date: 'Nov 02, 2024',
    comments: [],
    status: 'Approved'
  }
];

export const MOCK_USERS = [
  {
    id: 'u1',
    name: 'Aashika Adams',
    email: 'aashika@trekko.com',
    role: 'ADMIN',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aashika',
    stats: { totalTreks: 12, distanceCovered: 450, highestPoint: 5364 },
    history: ['1', '5', '18']
  },
  {
    id: 'u2',
    name: 'Student Explorer',
    email: 'student@example.com',
    role: 'TREKKER',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Explorer',
    stats: { totalTreks: 3, distanceCovered: 85, highestPoint: 3210 },
    history: ['3', '7']
  }
];

export const MOCK_ALERTS = [
  {
    id: 'a1',
    type: 'Weather',
    message: 'Heavy snowfall expected in Khumbu region. Avoid crossing passes.',
    severity: 'High',
    date: '2024-03-26'
  },
  {
    id: 'a2',
    type: 'Trail',
    message: 'Landslide near Bamboo on Langtang trail. Slow movement reported.',
    severity: 'Medium',
    date: '2024-03-25'
  }
];

export const SYSTEM_STATS = {
  activeUsers: 1250,
  popularTreks: [
    { name: 'Everest Base Camp', count: 450 },
    { name: 'Annapurna Circuit', count: 320 },
    { name: 'Mardi Himal', count: 280 }
  ],
  revenue: [
    { month: 'Jan', amount: 4500 },
    { month: 'Feb', amount: 5200 },
    { month: 'Mar', amount: 4800 }
  ]
};
