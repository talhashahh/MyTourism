/* ================================================================
   TRAVIO — Data File
   Pakistan Places, Photos, Videos Data
   ================================================================ */

// ===== Pakistan Places (Globe + Gallery + Trips) =====
const PLACES = [
    {
        id: 1, name: "Hunza Valley", region: "Gilgit-Baltistan",
        lat: 36.3167, lng: 74.6500,
        description: "Paradise on Earth — a breathtaking valley surrounded by the world's most majestic Karakoram peaks.",
        category: "valleys",
        tags: ["Mountains", "Valley", "Karakoram"],
        image: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80",
        featured: true
    },
    {
        id: 2, name: "Fairy Meadows", region: "Gilgit-Baltistan",
        lat: 35.3778, lng: 74.5895,
        description: "Nanga Parbat's magical basecamp — a lush green meadow beneath the world's ninth highest peak.",
        category: "mountains",
        tags: ["Nanga Parbat", "Camping", "Trekking"],
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
        featured: true
    },
    {
        id: 3, name: "Attabad Lake", region: "Gilgit-Baltistan",
        lat: 36.3311, lng: 74.8607,
        description: "A mesmerizing turquoise-blue lake formed by a 2010 landslide, now one of Pakistan's most stunning natural wonders.",
        category: "lakes",
        tags: ["Lake", "Turquoise", "Scenic"],
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        featured: true
    },
    {
        id: 4, name: "Swat Valley", region: "Khyber Pakhtunkhwa",
        lat: 35.2227, lng: 72.4258,
        description: "The Switzerland of Pakistan — lush green valleys, crystal rivers, and snow-capped mountains.",
        category: "valleys",
        tags: ["Valley", "Green", "River"],
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80",
        featured: true
    },
    {
        id: 5, name: "Skardu", region: "Gilgit-Baltistan",
        lat: 35.2971, lng: 75.6333,
        description: "Gateway to K2 and the mighty Karakoram — a desert plateau surrounded by towering peaks.",
        category: "mountains",
        tags: ["K2", "Desert", "Adventure"],
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
        featured: false
    },
    {
        id: 6, name: "Naran Kaghan", region: "Khyber Pakhtunkhwa",
        lat: 34.9012, lng: 73.6508,
        description: "Home of the magical Saif-ul-Malook Lake — a fairy tale valley steeped in Sufi legend.",
        category: "lakes",
        tags: ["Lake", "Valley", "Legend"],
        image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80",
        featured: true
    },
    {
        id: 7, name: "Murree", region: "Punjab",
        lat: 33.9042, lng: 73.3940,
        description: "Queen of Hills — a misty pine-forested mountain retreat nestled near the capital Islamabad.",
        category: "mountains",
        tags: ["Hills", "Pine Forest", "Snow"],
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
        featured: false
    },
    {
        id: 8, name: "Lahore", region: "Punjab",
        lat: 31.5204, lng: 74.3587,
        description: "The heart of Pakistan — a city of Mughal grandeur, vibrant culture, and legendary food.",
        category: "historical",
        tags: ["Historical", "Mughal", "Culture"],
        image: "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?w=800&q=80",
        featured: true
    },
    {
        id: 9, name: "Islamabad", region: "Capital Territory",
        lat: 33.6844, lng: 73.0479,
        description: "Pakistan's beautiful capital city — a planned metropolis nestled against the Margalla Hills.",
        category: "cities",
        tags: ["Capital", "Modern", "Hills"],
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
        featured: false
    },
    {
        id: 10, name: "Karachi", region: "Sindh",
        lat: 24.8607, lng: 67.0011,
        description: "City of Lights — Pakistan's economic powerhouse on the shores of the Arabian Sea.",
        category: "cities",
        tags: ["Coastal", "City", "Sea"],
        image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
        featured: false
    },
    {
        id: 11, name: "Kalash Valley", region: "Khyber Pakhtunkhwa",
        lat: 35.7010, lng: 71.7450,
        description: "Home of the ancient Kalash tribe — a living museum of unique culture, traditions, and festivals.",
        category: "historical",
        tags: ["Culture", "Tribe", "Unique"],
        image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
        featured: true
    },
    {
        id: 12, name: "Neelum Valley", region: "Azad Kashmir",
        lat: 34.5553, lng: 73.9969,
        description: "The crown jewel of Azad Kashmir — pristine rivers, dense forests, and emerald-green mountains.",
        category: "valleys",
        tags: ["Kashmir", "River", "Forest"],
        image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=800&q=80",
        featured: false
    },
    {
        id: 13, name: "Peshawar", region: "Khyber Pakhtunkhwa",
        lat: 34.0151, lng: 71.5249,
        description: "City of Flowers — one of Asia's oldest living cities, rich in Pashtun history and bustling bazaars.",
        category: "historical",
        tags: ["Historic", "Bazaar", "Ancient"],
        image: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?w=800&q=80",
        featured: false
    },
    {
        id: 14, name: "Deosai Plains", region: "Gilgit-Baltistan",
        lat: 35.0000, lng: 75.0833,
        description: "The Roof of the World — world's second highest plateau, a vast carpet of wildflowers at 4,114m.",
        category: "mountains",
        tags: ["Plateau", "Wildlife", "Trekking"],
        image: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800&q=80",
        featured: false
    },
    {
        id: 15, name: "Mohenjo-daro", region: "Sindh",
        lat: 27.3244, lng: 68.1375,
        description: "One of the world's earliest cities — a 5,000 year old UNESCO World Heritage archaeological marvel.",
        category: "historical",
        tags: ["UNESCO", "Archaeological", "Ancient"],
        image: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=800&q=80",
        featured: false
    },
    {
        id: 16, name: "Ratti Gali Lake", region: "Azad Kashmir",
        lat: 34.7000, lng: 73.6000,
        description: "A pristine alpine lake at 3,782m — surrounded by snow-capped peaks and wildflower meadows.",
        category: "lakes",
        tags: ["Alpine", "Lake", "Trek"],
        image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
        featured: false
    },
];

// ===== Videos Data =====
const VIDEOS = [
    {
        id: 1, title: "Hunza Valley — From Above",
        category: "Drone Footage",
        location: "Hunza, Gilgit-Baltistan",
        thumbnail: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=700&q=80",
        duration: "3:42",
        description: "Breathtaking aerial drone footage of Hunza Valley and the Karakoram Highway"
    },
    {
        id: 2, title: "Fairy Meadows — Timelapse",
        category: "Timelapse",
        location: "Nanga Parbat, GB",
        thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80",
        duration: "2:15",
        description: "Stars, Milky Way, and sunrise timelapse over the mighty Nanga Parbat"
    },
    {
        id: 3, title: "Attabad Lake — Drone Cinematic",
        category: "Drone Footage",
        location: "Attabad Lake, GB",
        thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80",
        duration: "4:10",
        description: "Cinematic flyover of the stunning turquoise Attabad Lake in Hunza"
    },
    {
        id: 4, title: "Swat Valley — Complete Travel Guide",
        category: "Travel Vlog",
        location: "Swat, KPK",
        thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700&q=80",
        duration: "12:30",
        description: "A complete travel guide and vlog through the beautiful Swat Valley"
    },
    {
        id: 5, title: "Lahore — City of History",
        category: "City Documentary",
        location: "Lahore, Punjab",
        thumbnail: "https://images.unsplash.com/photo-1598970605070-a38a6ccd3a2d?w=700&q=80",
        duration: "8:45",
        description: "Exploring Lahore's magnificent Mughal heritage, food street, and Badshahi Mosque"
    },
    {
        id: 6, title: "Kalash — Tribe & Culture",
        category: "Documentary",
        location: "Kalash Valley, KPK",
        thumbnail: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=700&q=80",
        duration: "15:20",
        description: "A documentary on the ancient Kalash tribe's unique culture, traditions, and festivals"
    },
    {
        id: 7, title: "Naran Kaghan — 4K",
        category: "Landscape Film",
        location: "Naran, KPK",
        thumbnail: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=700&q=80",
        duration: "5:55",
        description: "Stunning 4K footage of Naran, Kaghan Valley, and Saif-ul-Malook Lake"
    },
    {
        id: 8, title: "Skardu Desert & K2 Base",
        category: "Adventure Film",
        location: "Skardu, GB",
        thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&q=80",
        duration: "9:12",
        description: "Journey through Skardu's desert landscapes toward the base of K2"
    },
    {
        id: 9, title: "Deosai — Roof of the World",
        category: "Drone Footage",
        location: "Deosai, GB",
        thumbnail: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=700&q=80",
        duration: "6:30",
        description: "Breathtaking drone footage over Deosai Plains at 4,114m altitude"
    },
];
