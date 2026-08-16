
export interface Hotel {
  name: string;
  location: string;
  region: string;
  price: string;
  image: string;
}

export const hotelData: Hotel[] = [
  { 
    name: 'Namche Bazaar Lodge', 
    location: 'Namche Bazaar', 
    region: 'Everest',
    price: 'USD 15/night', 
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=900' 
  },
  { 
    name: 'Gorak Shep Rest House', 
    location: 'Gorak Shep', 
    region: 'Everest',
    price: 'USD 10/night', 
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=900' 
  },
  { 
    name: 'Pokhara Lakeside Inn', 
    location: 'Pokhara', 
    region: 'Annapurna',
    price: 'USD 35/night', 
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=900' 
  },
  { 
    name: 'Annapurna View Guest House', 
    location: 'Ghandruk', 
    region: 'Annapurna',
    price: 'USD 12/night', 
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=900' 
  },
  { 
    name: 'Thamel Boutique Hotel', 
    location: 'Thamel', 
    region: 'Kathmandu',
    price: 'USD 55/night', 
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=900' 
  },
  { 
    name: 'Lukla Mountain Teahouse', 
    location: 'Lukla', 
    region: 'Everest',
    price: 'USD 8/night', 
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=900' 
  },
  {
    name: 'Manaslu Heritage Lodge',
    location: 'Samagaon',
    region: 'Manaslu',
    price: 'USD 12/night',
    image: 'https://images.unsplash.com/photo-1548678912-31ec3849909c?q=80&w=900'
  },
  {
    name: 'Lo Manthang Boutique Stay',
    location: 'Upper Mustang',
    region: 'Mustang',
    price: 'USD 25/night',
    image: 'https://images.unsplash.com/photo-1505142446710-c3d39c4023c8?q=80&w=900'
  },
  {
    name: 'Langtang Valley Guest House',
    location: 'Kyanjin Gompa',
    region: 'Langtang',
    price: 'USD 10/night',
    image: 'https://images.unsplash.com/photo-1517512022714-f138a21bad8e?q=80&w=900'
  }
];
