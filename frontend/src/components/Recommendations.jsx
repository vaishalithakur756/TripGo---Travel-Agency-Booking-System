import React from "react";
import { motion } from "framer-motion";
import { MapPin, Star, Camera, Landmark, Utensils, Mountain } from "lucide-react";

const curatedData = {
  "Paris": [
    { name: "Eiffel Tower", type: "Landmark", icon: <Landmark className="w-5 h-5" />, desc: "The iconic iron lady of Paris.", rating: 4.8, image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&q=80&w=400" },
    { name: "Louvre Museum", type: "Culture", icon: <Camera className="w-5 h-5" />, desc: "World's largest art museum.", rating: 4.7, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=400" },
    { name: "Notre-Dame", type: "History", icon: <Mountain className="w-5 h-5" />, desc: "A masterpiece of French Gothic architecture.", rating: 4.6, image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=400" },
  ],
  "Delhi": [
    { name: "Red Fort", type: "History", icon: <Landmark className="w-5 h-5" />, desc: "A historic fort in old Delhi.", rating: 4.5, image: "https://images.unsplash.com/photo-1587474260584-1f35a491179a?auto=format&fit=crop&q=80&w=400" },
    { name: "India Gate", type: "Monument", icon: <Mountain className="w-5 h-5" />, desc: "War memorial at the heart of Delhi.", rating: 4.7, image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=400" },
    { name: "Qutub Minar", type: "Architecture", icon: <Star className="w-5 h-5" />, desc: "The tallest brick minaret in the world.", rating: 4.6, image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?auto=format&fit=crop&q=80&w=400" },
  ],
  "London": [
    { name: "Big Ben", type: "Landmark", icon: <Landmark className="w-5 h-5" />, desc: "The famous Great Bell of the clock.", rating: 4.8, image: "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&q=80&w=400" },
    { name: "London Eye", type: "View", icon: <Camera className="w-5 h-5" />, desc: "Giant Ferris wheel on the South Bank.", rating: 4.5, image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=400" },
    { name: "British Museum", type: "History", icon: <Star className="w-5 h-5" />, desc: "Dedicated to human history and culture.", rating: 4.7, image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&q=80&w=400" },
  ]
};

const genericPlaces = [
  { name: "Palace", type: "Landmark", icon: <Landmark className="w-5 h-5" />, desc: "A majestic royal residence with stunning architecture." },
  { name: "Gardens", type: "Nature", icon: <Mountain className="w-5 h-5" />, desc: "Beautifully manicured landscapes and exotic plants." },
  { name: "Old Fort", type: "History", icon: <Star className="w-5 h-5" />, desc: "Explore the ancient walls and secret passages." },
  { name: "Central Mall", type: "Lifestyle", icon: <Utensils className="w-5 h-5" />, desc: "The best place for food and shopping." }
];

const Recommendations = ({ city }) => {
  // Normalize city name for lookup
  const cityName = city ? city.split(',')[0].trim() : "";
  
  // Guaranteed working high-quality Unsplash images
  const reliableImages = [
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=600&auto=format&fit=crop", // India Gate
    "https://images.unsplash.com/photo-1548013146-72479768bbaa?q=80&w=600&auto=format&fit=crop", // Palace
    "https://images.unsplash.com/photo-1585123334904-845d60e97b29?q=80&w=600&auto=format&fit=crop", // Qutub Minar
    "https://images.unsplash.com/photo-1564507592333-c60657eaa0ae?q=80&w=600&auto=format&fit=crop", // Taj/Fort
  ];

  // Unique search keywords for each slot to avoid duplicates
  const slotKeywords = ["landmark", "nature", "culture", "street-view"];

  const places = curatedData[cityName] || genericPlaces.map((p, idx) => ({
    ...p,
    name: `${cityName || "City"} ${p.name}`,
    rating: (Math.random() * (5 - 4) + 4).toFixed(1),
    // Dynamically fetch unique images based on city + slot keyword + high-entropy random seed
    image: `https://loremflickr.com/600/600/${cityName.toLowerCase().replace(/\s+/g, '-')},${slotKeywords[idx % slotKeywords.length]},travel/all?lock=${Math.floor(Math.random() * 1000) + idx}`
  }));

  // Update curated images to be more specific if available
  if (curatedData[cityName]) {
    places.forEach((p, idx) => {
        if (!p.image) {
            p.image = `https://loremflickr.com/600/600/${cityName.toLowerCase()},${slotKeywords[idx % slotKeywords.length]},landmark/all?lock=${Math.floor(Math.random() * 1000) + idx}`;
        }
    });
  }

  return (
    <div className="mt-12 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-[3rem] p-8 md:p-12 border border-white/40 dark:border-gray-700 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white flex items-center justify-center md:justify-start gap-3">
          <MapPin className="text-blue-600 w-8 h-8" />
          Explore {cityName || "the Destination"}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg font-medium">
          Top-rated places you shouldn't miss.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {places.map((place, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col group"
          >
            {/* The Image - Square in 4 columns */}
            <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-xl mb-4 border-2 border-white dark:border-gray-700">
              <img 
                src={place.image} 
                alt={place.name}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop"; // Final fallback
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Rating on top of image */}
              <div className="absolute top-4 right-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md px-3 py-1 rounded-full shadow-lg flex items-center text-yellow-500 font-bold text-sm">
                <Star className="w-4 h-4 fill-current mr-1" />
                {place.rating}
              </div>
            </div>

            {/* Content below image */}
            <div className="px-2">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">
                  {place.type}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                {place.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 line-clamp-2 leading-relaxed">
                {place.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Recommendations;
