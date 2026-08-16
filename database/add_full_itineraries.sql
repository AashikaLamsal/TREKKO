-- Full Itineraries for New Destinations
USE trekko_db;

-- 1. Kanchenjunga Circuit (22 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Kanchenjunga Circuit', 'Eastern Nepal', 22, 'Challenging', 'Senior Mountain Guide', 
'[
  {"day": 1, "activity": "Arrival in Kathmandu", "altitude": 1400},
  {"day": 2, "activity": "Trek Preparation and Permit Processing", "altitude": 1400},
  {"day": 3, "activity": "Fly to Bhadrapur, Drive to Taplejung", "altitude": 1820},
  {"day": 4, "activity": "Trek to Chirwa", "altitude": 1270},
  {"day": 5, "activity": "Trek to Sekathum", "altitude": 1585},
  {"day": 6, "activity": "Trek to Amjilosa", "altitude": 2395},
  {"day": 7, "activity": "Trek to Gyabla", "altitude": 2730},
  {"day": 8, "activity": "Trek to Ghunsa", "altitude": 3595},
  {"day": 9, "activity": "Acclimatization Day in Ghunsa", "altitude": 3595},
  {"day": 10, "activity": "Trek to Khambachen", "altitude": 4145},
  {"day": 11, "activity": "Trek to Lhonak", "altitude": 4780},
  {"day": 12, "activity": "Hike to Pangpema (North Base Camp)", "altitude": 5143},
  {"day": 13, "activity": "Trek back to Ghunsa", "altitude": 3595},
  {"day": 14, "activity": "Trek to Sele La", "altitude": 4290},
  {"day": 15, "activity": "Cross Mirgin La Pass to Tseram", "altitude": 3870},
  {"day": 16, "activity": "Hike to Oktang (South Base Camp)", "altitude": 4730},
  {"day": 17, "activity": "Trek to Yamphudin", "altitude": 2080},
  {"day": 18, "activity": "Trek to Khebang", "altitude": 1910},
  {"day": 19, "activity": "Trek to Khandembe", "altitude": 1420},
  {"day": 20, "activity": "Drive to Ilam", "altitude": 1200},
  {"day": 21, "activity": "Drive to Bhadrapur, Fly to Kathmandu", "altitude": 1400},
  {"day": 22, "activity": "Final Departure", "altitude": 1400}
]', 
'Taplejung District Hospital: +977-24-460123. Emergency Heli Evacuation available via Kathmandu coordination.');

-- 2. Makalu Base Camp (18 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Makalu Base Camp', 'Sankhuwasabha', 18, 'Challenging', 'Wilderness Specialist Guide',
'[
  {"day": 1, "activity": "Arrival in Kathmandu", "altitude": 1400},
  {"day": 2, "activity": "Trek Briefing", "altitude": 1400},
  {"day": 3, "activity": "Fly to Tumlingtar, Drive to Num", "altitude": 1560},
  {"day": 4, "activity": "Trek to Seduwa", "altitude": 1500},
  {"day": 5, "activity": "Trek to Tashigaon", "altitude": 2100},
  {"day": 6, "activity": "Rest Day in Tashigaon", "altitude": 2100},
  {"day": 7, "activity": "Trek to Khongma Danda", "altitude": 3500},
  {"day": 8, "activity": "Cross Shipton La to Mumbuk", "altitude": 4229},
  {"day": 9, "activity": "Trek to Yangle Kharka", "altitude": 3600},
  {"day": 10, "activity": "Trek to Langmale Kharka", "altitude": 4410},
  {"day": 11, "activity": "Trek to Makalu Base Camp", "altitude": 4870},
  {"day": 12, "activity": "Explore Base Camp area", "altitude": 4870},
  {"day": 13, "activity": "Trek back to Yangle Kharka", "altitude": 3600},
  {"day": 14, "activity": "Trek back to Khongma", "altitude": 3500},
  {"day": 15, "activity": "Trek to Seduwa", "altitude": 1500},
  {"day": 16, "activity": "Trek to Num", "altitude": 1560},
  {"day": 17, "activity": "Fly to Kathmandu from Tumlingtar", "altitude": 1400},
  {"day": 18, "activity": "Final Departure", "altitude": 1400}
]', 
'Khandbari Hospital: +977-29-560123. Satellite phone recommended.');

-- 3. Upper Dolpo Circuit (24 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Upper Dolpo Circuit', 'Dolpa', 24, 'Extremely Challenging', 'Culture & Nature Expert',
'[
  {"day": 1, "activity": "Arrival in Kathmandu", "altitude": 1400},
  {"day": 2, "activity": "Fly to Nepalgunj", "altitude": 150},
  {"day": 3, "activity": "Fly to Jhupal, Trek to Dunai", "altitude": 2140},
  {"day": 4, "activity": "Trek to Ankhe", "altitude": 2896},
  {"day": 5, "activity": "Trek to Sulighat", "altitude": 3500},
  {"day": 6, "activity": "Trek to Phoksundo Lake", "altitude": 3611},
  {"day": 7, "activity": "Rest Day at Phoksundo", "altitude": 3611},
  {"day": 8, "activity": "Trek to Phoksundo Khola", "altitude": 3700},
  {"day": 9, "activity": "Trek to Lar Tsa", "altitude": 4120},
  {"day": 10, "activity": "Cross Kang La Pass to Shey Gompa", "altitude": 5350},
  {"day": 11, "activity": "Rest Day at Shey Gompa", "altitude": 4343},
  {"day": 12, "activity": "Cross Shey La to Namgung Gompa", "altitude": 4360},
  {"day": 13, "activity": "Trek to Saldang", "altitude": 3770},
  {"day": 14, "activity": "Trek to Yangze Gompa", "altitude": 4960},
  {"day": 15, "activity": "Trek to Sibu", "altitude": 4542},
  {"day": 16, "activity": "Trek to Jeng La Base Camp", "altitude": 4900},
  {"day": 17, "activity": "Cross Jeng La to Tokyu", "altitude": 5220},
  {"day": 18, "activity": "Trek to Dho Tarap", "altitude": 4040},
  {"day": 19, "activity": "Rest Day at Dho Tarap", "altitude": 4040},
  {"day": 20, "activity": "Trek to Tarap Khola", "altitude": 3800},
  {"day": 21, "activity": "Trek to Khani Gaun", "altitude": 3150},
  {"day": 22, "activity": "Trek to Tarakot", "altitude": 2537},
  {"day": 23, "activity": "Trek back to Jhupal", "altitude": 2475},
  {"day": 24, "activity": "Fly to Nepalgunj and Kathmandu", "altitude": 1400}
]', 
'Dunai Hospital: +977-87-550123. Restricted Area Permit mandatory.');

-- 4. Gokyo Lakes & Ri (14 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Gokyo Lakes & Ri', 'Khumbu', 14, 'Moderate-Challenging', 'Sherpa Mountain Guide',
'[
  {"day": 1, "activity": "Arrival in Kathmandu", "altitude": 1400},
  {"day": 2, "activity": "Full Prep Day", "altitude": 1400},
  {"day": 3, "activity": "Fly to Lukla, Trek to Phakding", "altitude": 2610},
  {"day": 4, "activity": "Trek to Namche Bazaar", "altitude": 3440},
  {"day": 5, "activity": "Acclimatization at Namche", "altitude": 3440},
  {"day": 6, "activity": "Trek to Dole", "altitude": 4110},
  {"day": 7, "activity": "Trek to Machhermo", "altitude": 4470},
  {"day": 8, "activity": "Trek to Gokyo Lakes", "altitude": 4790},
  {"day": 9, "activity": "Summit Gokyo Ri & Lake Exploration", "altitude": 5357},
  {"day": 10, "activity": "Trek back to Dole", "altitude": 4110},
  {"day": 11, "activity": "Trek back to Namche", "altitude": 3440},
  {"day": 12, "activity": "Trek to Lukla", "altitude": 2860},
  {"day": 13, "activity": "Fly to Kathmandu", "altitude": 1400},
  {"day": 14, "activity": "Final Departure", "altitude": 1400}
]', 
'Khunde Hospital: +977-38-540123. NAMCHE Rescue Post nearby.');

-- 5. Pikey Peak Panorama (7 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Pikey Peak Panorama', 'Lower Khumbu', 7, 'Easy-Moderate', 'Local Culture Guide',
'[
  {"day": 1, "activity": "Drive Kathmandu to Dhap", "altitude": 2850},
  {"day": 2, "activity": "Trek to Jhapre", "altitude": 2820},
  {"day": 3, "activity": "Trek to Pikey Peak Base Camp", "altitude": 3640},
  {"day": 4, "activity": "Summit Pikey Peak & Trek to Loding", "altitude": 4065},
  {"day": 5, "activity": "Trek to Junbesi", "altitude": 2700},
  {"day": 6, "activity": "Trek to Phaplu", "altitude": 2470},
  {"day": 7, "activity": "Fly/Drive back to Kathmandu", "altitude": 1400}
]', 
'Phaplu Hospital: +977-38-520123.');

-- 6. Ama Dablam Base Camp (10 Days)
INSERT INTO admin_itineraries (name, region, days, difficulty, guide, day_plans_json, emergency_info)
VALUES ('Ama Dablam Base Camp', 'Khumbu', 10, 'Moderate', 'Experienced Sherpa Guide',
'[
  {"day": 1, "activity": "Fly to Lukla, Trek to Phakding", "altitude": 2610},
  {"day": 2, "activity": "Trek to Namche Bazaar", "altitude": 3440},
  {"day": 3, "activity": "Acclimatization in Namche", "altitude": 3440},
  {"day": 4, "activity": "Trek to Pangboche", "altitude": 3930},
  {"day": 5, "activity": "Hike to Ama Dablam Base Camp", "altitude": 4600},
  {"day": 6, "activity": "Trek to Tengboche Monastery", "altitude": 3860},
  {"day": 7, "activity": "Trek back to Namche", "altitude": 3440},
  {"day": 8, "activity": "Trek to Lukla", "altitude": 2860},
  {"day": 9, "activity": "Fly to Kathmandu", "altitude": 1400},
  {"day": 10, "activity": "Final Departure", "altitude": 1400}
]', 
'Lukla Medical Center: +977-38-540111.');
