-- Professional Authentic Itineraries for Trekko
USE trekko_db;

-- Clear existing admin itineraries to avoid duplicates and starting fresh with high-quality data
TRUNCATE TABLE admin_itineraries;

-- 1. EVEREST BASE CAMP (14 DAYS)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Everest Base Camp', 'Khumbu / Everest Region', 14, 'Hard', 'Senior Sherpa Sirdar', 
'[
  {
    "day": 1,
    "date": "",
    "activities": [
      { "time": "06:00", "description": "Flight from Kathmandu/Ramechhap to Lukla", "location": "Lukla", "altitude": "2860", "distance": "135", "accommodation": "Tea House" },
      { "time": "09:30", "description": "Trek start towards Phakding", "location": "Phakding", "altitude": "2610", "distance": "8", "accommodation": "Phakding Lodge" }
    ]
  },
  {
    "day": 2,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek through Dudh Koshi valley, crossing Hillary Bridge", "location": "Monjo", "altitude": "2835", "distance": "5", "accommodation": "" },
      { "time": "15:00", "description": "Final steep climb to Namche Bazaar", "location": "Namche Bazaar", "altitude": "3440", "distance": "6", "accommodation": "Sherpa Home" }
    ]
  },
  {
    "day": 3,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Acclimatization hike to Everest View Hotel", "location": "Syangboche", "altitude": "3880", "distance": "4", "accommodation": "Sherpa Home" },
      { "time": "13:00", "description": "Visit Sherpa Culture Museum and Hillary School", "location": "Namche Bazaar", "altitude": "3440", "distance": "1", "accommodation": "Sherpa Home" }
    ]
  },
  {
    "day": 4,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek towards Tengboche with views of Ama Dablam", "location": "Phunki Tenga", "altitude": "3250", "distance": "7", "accommodation": "" },
      { "time": "15:30", "description": "Visit Tengboche Monastery for evening prayers", "location": "Tengboche", "altitude": "3860", "distance": "3", "accommodation": "Tengboche Lodge" }
    ]
  },
  {
    "day": 5,
    "date": "",
    "activities": [
      { "time": "08:30", "description": "Descent through rhododendron forests to Imja Khola", "location": "Pangboche", "altitude": "3930", "distance": "4", "accommodation": "" },
      { "time": "16:00", "description": "Arrive at the windy village of Dingboche", "location": "Dingboche", "altitude": "4410", "distance": "6", "accommodation": "Dingboche Resort" }
    ]
  },
  {
    "day": 6,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Acclimatization hike to Nangkartshang Peak", "location": "Nangkartshang", "altitude": "5083", "distance": "3", "accommodation": "Dingboche Resort" }
    ]
  },
  {
    "day": 7,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek across the Thukla Pass (Memorial Area)", "location": "Thukla", "altitude": "4620", "distance": "5", "accommodation": "" },
      { "time": "15:00", "description": "Stay at the foot of the Khumbu Glacier", "location": "Lobuche", "altitude": "4910", "distance": "4", "accommodation": "Lobuche Lodge" }
    ]
  },
  {
    "day": 8,
    "date": "",
    "activities": [
      { "time": "07:30", "description": "Trek to Gorakshep, lunch, then proceed to Base Camp", "location": "Gorakshep", "altitude": "5160", "distance": "5", "accommodation": "" },
      { "time": "16:00", "description": "Reach Everest Base Camp! Return to Gorakshep", "location": "EBC", "altitude": "5364", "distance": "6", "accommodation": "Buddha Lodge" }
    ]
  },
  {
    "day": 9,
    "date": "",
    "activities": [
      { "time": "04:30", "description": "Sunrise hike to Kala Patthar for the best Everest view", "location": "Kala Patthar", "altitude": "5545", "distance": "3", "accommodation": "" },
      { "time": "15:00", "description": "Long descent to the flat valley of Pheriche", "location": "Pheriche", "altitude": "4240", "distance": "12", "accommodation": "Windy Valley Lodge" }
    ]
  },
  {
    "day": 10,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek back through Pangboche and Tengboche", "location": "Namche Bazaar", "altitude": "3440", "distance": "15", "accommodation": "Sherpa Home" }
    ]
  },
  {
    "day": 11,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Final descent to Lukla", "location": "Lukla", "altitude": "2860", "distance": "18", "accommodation": "Lukla Lodge" }
    ]
  },
  {
    "day": 12,
    "date": "",
    "activities": [
      { "time": "07:00", "description": "Fly back to Kathmandu", "location": "Kathmandu", "altitude": "1400", "distance": "135", "accommodation": "Hotel Yak & Yeti" }
    ]
  },
  {
    "day": 13,
    "date": "",
    "activities": [
      { "time": "10:00", "description": "Kathmandu sightseeing & Buffer day", "location": "Kathmandu", "altitude": "1400", "distance": "0", "accommodation": "Hotel Yak & Yeti" }
    ]
  },
  {
    "day": 14,
    "date": "",
    "activities": [
      { "time": "12:00", "description": "Final departure from Tribhuvan International Airport", "location": "Airport", "altitude": "1400", "distance": "5", "accommodation": "" }
    ]
  }
]', 
'Himalayan Rescue Association (Pheriche): +977-1-4440292. Emergency Heli: 98510-XXXXX. Lukla Hospital: +977-38-540111.');

-- 2. ANNAPURNA BASE CAMP (11 DAYS)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Annapurna Base Camp', 'Annapurna Region', 11, 'Moderate', 'Mountain Expert', 
'[
  {
    "day": 1,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Drive from Pokhara to Nayapul", "location": "Nayapul", "altitude": "1070", "distance": "42", "accommodation": "" },
      { "time": "16:00", "description": "Trek to Tikhedhunga", "location": "Tikhedhunga", "altitude": "1540", "distance": "9", "accommodation": "Lodge" }
    ]
  },
  {
    "day": 2,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Climb 3,000 stone steps of Ulleri", "location": "Ulleri", "altitude": "1960", "distance": "3", "accommodation": "" },
      { "time": "16:00", "description": "Arrive at the beautiful village of Ghorepani", "location": "Ghorepani", "altitude": "2860", "distance": "8", "accommodation": "Hilltop Lodge" }
    ]
  },
  {
    "day": 3,
    "date": "",
    "activities": [
      { "time": "05:00", "description": "Poon Hill Sunrise (Annapurna + Dhaulagiri panorama)", "location": "Poon Hill", "altitude": "3210", "distance": "3", "accommodation": "" },
      { "time": "15:00", "description": "Trek to Tadapani through oak forests", "location": "Tadapani", "altitude": "2630", "distance": "9", "accommodation": "Forest View Lodge" }
    ]
  },
  {
    "day": 4,
    "date": "",
    "activities": [
      { "time": "08:30", "description": "Descend to Kimrong Khola and climb to Chhomrong", "location": "Chhomrong", "altitude": "2170", "distance": "10", "accommodation": "Gurung Lodge" }
    ]
  },
  {
    "day": 5,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Descent to Chhomrong Khola and climb to Sinuwa", "location": "Sinuwa", "altitude": "2340", "distance": "4", "accommodation": "" },
      { "time": "15:30", "description": "Continue trek through bamboo forests to Dovan", "location": "Dovan", "altitude": "2600", "distance": "6", "accommodation": "Riverside Lodge" }
    ]
  },
  {
    "day": 6,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Climb past Himalaya Hotel to Hinku Cave", "location": "Hinku", "altitude": "3100", "distance": "5", "accommodation": "" },
      { "time": "15:00", "description": "Arrive at Deurali, gateway to the sanctuary", "location": "Deurali", "altitude": "3230", "distance": "3", "accommodation": "Deurali Lodge" }
    ]
  },
  {
    "day": 7,
    "date": "",
    "activities": [
      { "time": "07:30", "description": "Trek to Machhapuchhre Base Camp", "location": "MBC", "altitude": "3700", "distance": "4", "accommodation": "" },
      { "time": "14:00", "description": "Reach Annapurna Base Camp (The Sanctuary)", "location": "ABC", "altitude": "4130", "distance": "3", "accommodation": "Base Camp Lodge" }
    ]
  },
  {
    "day": 8,
    "date": "",
    "activities": [
      { "time": "06:00", "description": "Sunrise over Annapurna South and Machhapuchhre", "location": "ABC", "altitude": "4130", "distance": "0", "accommodation": "" },
      { "time": "16:00", "description": "Long descent back to Bamboo", "location": "Bamboo", "altitude": "2310", "distance": "14", "accommodation": "Bamboo Lodge" }
    ]
  },
  {
    "day": 9,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek to Jhinu Danda", "location": "Jhinu", "altitude": "1780", "distance": "8", "accommodation": "Hot Spring Lodge" },
      { "time": "15:00", "description": "Relax in the natural riverside hot springs", "location": "Modi Khola", "altitude": "1650", "distance": "1", "accommodation": "" }
    ]
  },
  {
    "day": 10,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Trek to Siwai and drive back to Pokhara", "location": "Pokhara", "altitude": "820", "distance": "12", "accommodation": "Lakeside Hotel" }
    ]
  },
  {
    "day": 11,
    "date": "",
    "activities": [
      { "time": "10:00", "description": "Drive/Fly back to Kathmandu", "location": "Kathmandu", "altitude": "1400", "distance": "200", "accommodation": "" }
    ]
  }
]', 
'Pokhara Hospital: +977-61-520123. ACAP Office Ghandruk: +977-61-460123. Rescue Heli: 105.');

-- 3. GHANDRUK VILLAGE (3 DAYS)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Ghandruk Heritage', 'Annapurna Region', 3, 'Easy', 'Local Gurung Expert', 
'[
  {
    "day": 1,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Drive from Pokhara to Nayapul / Kimche", "location": "Kimche", "altitude": "1640", "distance": "45", "accommodation": "" },
      { "time": "15:00", "description": "Short trek to Ghandruk village", "location": "Ghandruk", "altitude": "1940", "distance": "4", "accommodation": "Gurung Guest House" }
    ]
  },
  {
    "day": 2,
    "date": "",
    "activities": [
      { "time": "05:45", "description": "Sunrise views of Annapurna South and Hiunchuli", "location": "Ghandruk", "altitude": "1940", "distance": "0", "accommodation": "" },
      { "time": "10:00", "description": "Visit Gurung Cultural Museum and traditional houses", "location": "Museum", "altitude": "1940", "distance": "1", "accommodation": "" },
      { "time": "14:00", "description": "Walk through the stone-paved alleys and village farms", "location": "Ghandruk", "altitude": "1940", "distance": "3", "accommodation": "Gurung Guest House" }
    ]
  },
  {
    "day": 3,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Trek down to Birethanti", "location": "Birethanti", "altitude": "1025", "distance": "10", "accommodation": "" },
      { "time": "14:00", "description": "Drive back to Pokhara", "location": "Pokhara", "altitude": "820", "distance": "42", "accommodation": "" }
    ]
  }
]', 
'Ghandruk Health Post: +977-61-460123. Tourist Police Pokhara: +977-61-462761.');

-- 4. MANASLU CIRCUIT (17 DAYS)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Manaslu Circuit', 'Gorkha / Manaslu', 17, 'Expert', 'Expedition Leader', 
'[
  {
    "day": 1,
    "date": "",
    "activities": [
      { "time": "07:00", "description": "Long drive from Kathmandu to Maccha Khola", "location": "Maccha Khola", "altitude": "930", "distance": "160", "accommodation": "Local Lodge" }
    ]
  },
  {
    "day": 2,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek through the Budhi Gandaki valley to Jagat", "location": "Jagat", "altitude": "1410", "distance": "12", "accommodation": "Jagat Lodge" }
    ]
  },
  {
    "day": 3,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek to Deng, entering the restricted area", "location": "Deng", "altitude": "1800", "distance": "14", "accommodation": "Deng Lodge" }
    ]
  },
  {
    "day": 4,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek through bamboo and rhododendron forests to Namrung", "location": "Namrung", "altitude": "2660", "distance": "15", "accommodation": "Namrung Lodge" }
    ]
  },
  {
    "day": 5,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Ascend to Lho with views of Manaslu", "location": "Lho", "altitude": "3180", "distance": "10", "accommodation": "Lho Lodge" }
    ]
  },
  {
    "day": 6,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek to Samagaon, the heart of the Nubri people", "location": "Samagaon", "altitude": "3530", "distance": "8", "accommodation": "Sama Lodge" }
    ]
  },
  {
    "day": 7,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Acclimatization day: Hike to Birendra Lake or Manaslu Base Camp", "location": "MBC", "altitude": "4800", "distance": "8", "accommodation": "Sama Lodge" }
    ]
  },
  {
    "day": 8,
    "date": "",
    "activities": [
      { "time": "08:30", "description": "Trek to Samdo, the last village before the pass", "location": "Samdo", "altitude": "3860", "distance": "8", "accommodation": "Samdo Lodge" }
    ]
  },
  {
    "day": 9,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Ascend to Dharmasala (Larkya Phedi)", "location": "Dharmasala", "altitude": "4460", "distance": "7", "accommodation": "Stone Hut" }
    ]
  },
  {
    "day": 10,
    "date": "",
    "activities": [
      { "time": "04:00", "description": "Cross Larkya La Pass (The highest point)", "location": "Larkya La", "altitude": "5106", "distance": "10", "accommodation": "" },
      { "time": "16:00", "description": "Steep descent to Bimthang", "location": "Bimthang", "altitude": "3720", "distance": "8", "accommodation": "Bimthang Lodge" }
    ]
  },
  {
    "day": 11,
    "date": "",
    "activities": [
      { "time": "08:30", "description": "Descent through the Dudh Khola to Tilije", "location": "Tilije", "altitude": "2300", "distance": "12", "accommodation": "Tilije Lodge" }
    ]
  },
  {
    "day": 12,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek to Dharapani, joining the Annapurna Circuit", "location": "Dharapani", "altitude": "1860", "distance": "6", "accommodation": "" },
      { "time": "14:00", "description": "Drive to Besisahar", "location": "Besisahar", "altitude": "760", "distance": "40", "accommodation": "Besisahar Hotel" }
    ]
  },
  {
    "day": 13,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Drive back to Kathmandu", "location": "Kathmandu", "altitude": "1400", "distance": "175", "accommodation": "" }
    ]
  }
]', 
'Gorkha District Hospital: +977-64-420123. Manaslu Conservation Area Project (MCAP): +977-64-420101. Satellite phone required for Dharmasala.');

-- 5. LANGTANG VALLEY (8 DAYS)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Langtang Valley', 'Rasuwa / Langtang', 8, 'Moderate', 'Mountain Enthusiast', 
'[
  {
    "day": 1,
    "date": "",
    "activities": [
      { "time": "07:30", "description": "Drive from Kathmandu to Syabrubesi", "location": "Syabrubesi", "altitude": "1460", "distance": "122", "accommodation": "Syabru Lodge" }
    ]
  },
  {
    "day": 2,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek along Langtang Khola to Lama Hotel", "location": "Lama Hotel", "altitude": "2470", "distance": "11", "accommodation": "Lama Hotel Lodge" }
    ]
  },
  {
    "day": 3,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Trek to Langtang Village (Newly rebuilt)", "location": "Langtang Village", "altitude": "3430", "distance": "12", "accommodation": "Eco Lodge" }
    ]
  },
  {
    "day": 4,
    "date": "",
    "activities": [
      { "time": "09:00", "description": "Easy trek to Kyanjin Gompa", "location": "Kyanjin Gompa", "altitude": "3870", "distance": "6", "accommodation": "Mountain View Lodge" }
    ]
  },
  {
    "day": 5,
    "date": "",
    "activities": [
      { "time": "05:00", "description": "Sunrise hike to Kyanjin Ri or Tserko Ri", "location": "Kyanjin Ri", "altitude": "4773", "distance": "5", "accommodation": "Mountain View Lodge" },
      { "time": "14:00", "description": "Visit the local Cheese Factory", "location": "Cheese Factory", "altitude": "3870", "distance": "1", "accommodation": "" }
    ]
  },
  {
    "day": 6,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Long descent back to Lama Hotel", "location": "Lama Hotel", "altitude": "2470", "distance": "18", "accommodation": "Lama Hotel Lodge" }
    ]
  },
  {
    "day": 7,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Return trek to Syabrubesi", "location": "Syabrubesi", "altitude": "1460", "distance": "11", "accommodation": "Syabru Lodge" }
    ]
  },
  {
    "day": 8,
    "date": "",
    "activities": [
      { "time": "08:00", "description": "Drive back to Kathmandu", "location": "Kathmandu", "altitude": "1400", "distance": "122", "accommodation": "" }
    ]
  }
]', 
'Dhunche Hospital: +977-10-540123. Langtang National Park Office: +977-10-540119.');
