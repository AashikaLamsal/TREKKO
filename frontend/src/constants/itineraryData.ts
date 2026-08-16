
// 1. Logistical Itineraries
export const trekItineraries: Record<string, any[]> = {
    'Everest Base Camp': [
      { day: 1, activity: 'KTM to Lukla & Phakding', desc: 'Dramatic flight to Lukla and a 4-hour descent to Phakding.' },
      { day: 2, activity: 'Namche Bazaar Ascent', desc: 'Cross the Hillary Bridge and climb to the Sherpa capital.' }
    ],
    'Annapurna Circuit': [
      { day: 1, activity: 'KTM to Besisahar Drive', desc: '8-hour scenic drive from the capital to the trek trailhead.' },
      { day: 2, activity: 'Besisahar to Dharapani', desc: 'Jeep transfer through deep Marsyangdi river gorges.' }
    ],
    'Ghandruk Village': [
        { dayNumber: 1, title: 'KTM to Pokhara & Nayapul', altitude: '1070', description: 'Travel to Pokhara and drive to the Nayapul trailhead.' },
        { dayNumber: 2, title: 'Ghandruk Heritage Trek', altitude: '2010', description: 'Steep climb through stone-paved trails to the beautiful Gurung village of Ghandruk.' },
        { dayNumber: 3, title: 'Explore Ghandruk & Return', altitude: '1070', description: 'Visit the local museum and descend back to Nayapul for the return drive.' }
    ],
    'Ghorepani Poon Hill': [
        { day: 1, activity: 'KTM to Pokhara & Nayapul', desc: 'Travel to Pokhara and drive to the trek starting point.' },
        { day: 2, activity: 'Ulleri Ascent', desc: 'Climb the famous 3,000 stone steps to the village of Ulleri.' }
    ],
    'Manaslu Circuit Full': [
      { day: 1, activity: 'KTM to Sotikhola', desc: 'Rugged drive along the Budhi Gandaki river.' },
      { day: 2, activity: 'Trek to Maccha Khola', desc: 'Begin the journey through lush sub-tropical forests.' }
    ],
    'Upper Mustang': [
      { day: 1, activity: 'KTM to Jomsom Flight', desc: 'Spectacular flight through the world\'s deepest gorge.' },
      { day: 2, activity: 'Jeep to Kagbeni', desc: 'Enter the restricted forbidden kingdom area.' }
    ],
    'Langtang Valley': [
      { day: 1, activity: 'KTM to Syabrubesi', desc: 'Mountain drive through local villages and high ridges.' },
      { day: 2, activity: 'Trek to Lama Hotel', desc: 'Forest hike along the Langtang Khola river.' }
    ],
    'Mardi Himal': [
      { day: 1, activity: 'KTM to Pokhara & Drive to Kande', desc: 'Morning flight to Pokhara and drive to the ridge start.' },
      { day: 2, activity: 'Trek to Forest Camp', desc: 'Ascend through rhododendron forests with Annapurna views.' }
    ],
    'Nagarkot Panorama': [
      { day: 1, activity: 'KTM to Nagarkot Drive', desc: '1.5 hour drive to the famous hill station ridge.' },
      { day: 2, activity: 'Sunrise & Hike to Changunarayan', desc: 'Dawn views of 8 Himalayan ranges followed by a heritage hike.' }
    ]
};

// 2. Community Hidden Gem Itineraries
export const gemItineraries: Record<string, any[]> = {
    'Lo Manthang hidden royal cave tunnels': [
        { day: 1, activity: 'KTM to Jomsom & Ghami', desc: 'Flight to Jomsom & Jeep drive to Ghami village.' },
        { day: 2, activity: 'Lo Manthang Caves', desc: 'Reach the walled city and explore the royal tunnels.' }
    ],
    'Mong La secret sunrise knoll': [
        { day: 1, activity: 'KTM to Lukla & Phakding', desc: 'Flight to Lukla and initial trek to Phakding.' },
        { day: 2, activity: 'Namche to Mong La', desc: 'Hike to the secret knoll for sunrise views.' }
    ],
    'Crystal Mountain hidden kora points': [
        { day: 1, activity: 'KTM to Juphal & Dunai', desc: 'Flight to Juphal and start of the remote Dolpo trek.' },
        { day: 2, activity: 'Shey Gompa Kora', desc: 'Follow the sacred pilgrim path around the mountain.' }
    ],
    'Rara hidden pine ridge west shore': [
        { day: 1, activity: 'KTM to Talcha & Rara', desc: 'Flight to Talcha and forest trek to the lake shore.' },
        { day: 2, activity: 'West Shore Ridge', desc: 'Panoramic hike to the highest ridge on the west.' }
    ],
    'Rupche hidden waterfall bowl': [
        { day: 1, activity: 'KTM to Syabrubesi', desc: 'Full day scenic drive to the Langtang gateway.' },
        { day: 2, activity: 'Waterfall Bowl', desc: 'Hike behind cliffs to the natural amphitheater.' }
    ],
    'Pungyen hidden glacier wall': [
        { day: 1, activity: 'KTM to Sotikhola', desc: 'Long drive from KTM to the start of Manaslu circuit.' },
        { day: 2, activity: 'Pungyen Glacier', desc: 'Trek from Samagaun to the vertical ice wall.' }
    ],
    'Langshisha hidden side valley': [
        { day: 1, activity: 'KTM to Kyanjin', desc: 'Travel deep into Langtang to the Kyanjin settlement.' },
        { day: 2, activity: 'Langshisha Valley', desc: 'Wild side valley trek to find blue sheep.' }
    ],
    'Khumjung hidden monastery backside ridge': [
        { day: 1, activity: 'KTM to Namche', desc: 'Flight to Lukla and trek to the Sherpa capital.' },
        { day: 2, activity: 'Backside Ridge', desc: 'A monks-only trail with unique Everest views.' }
    ],
    'Samagaun old mani-wall village lanes': [
        { day: 1, activity: 'KTM to Maccha Khola', desc: 'Drive and trek along the Budhi Gandaki river.' },
        { day: 2, activity: 'Heritage Walk', desc: 'Explore the ancient stone corridors of Samagaun.' }
    ]
};

export default trekItineraries;
