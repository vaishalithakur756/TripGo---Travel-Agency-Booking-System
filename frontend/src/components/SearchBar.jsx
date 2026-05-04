import React, { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { usePlacesWidget } from "react-google-autocomplete";
import { useNavigate } from "react-router-dom";

const placesOptions = {
  types: ["(regions)"],
};

const SearchBar = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isApiEnabled = apiKey && apiKey !== "YOUR_GOOGLE_MAPS_API_KEY";

  const handleSearch = useCallback((address) => {
    if (!address) return;

    const customTour = {
      id: `custom-${Date.now()}`,
      title: `Trip to ${address}`,
      city: address,
      price: 15000,
      maxGroupSize: 10,
      desc: `Experience an unforgettable journey to ${address}. Book your custom trip now!`,
      photo:
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop",
      reviews: [],
      avgRating: 5.0,
      featured: false,
    };

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    navigate("/booking", {
      state: {
        tour: customTour,
        selectedDate: tomorrow.toISOString(),
      },
    });
  }, [navigate]);

  const { ref: materialRef } = usePlacesWidget({
    apiKey: apiKey,
    onPlaceSelected: useCallback((place) => {
      const address = place.formatted_address || place.name;
      setSearchValue(address);
      handleSearch(address);
    }, [handleSearch]),
    options: placesOptions,
  });

  const handleManualSearch = () => {
    if (searchValue) {
        handleSearch(searchValue);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
        handleManualSearch();
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center my-20 px-4"
      initial={{ opacity: 0.2, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        Where do you want to go <span className="text-blue-600 dark:text-brand-accent">today?</span>
      </h1>
      <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-2xl">
        Discover your next adventure. Search for any city, country, or landmark
        worldwide and start your journey.
      </p>

      <div className="relative w-full max-w-2xl">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="w-6 h-6 text-gray-400" />
        </div>
        <input
          ref={isApiEnabled ? materialRef : null}
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-12 pr-6 py-4 rounded-full border-2 border-gray-200 dark:border-white/10 shadow-sm focus:border-blue-500 dark:focus:border-brand-accent focus:ring-4 focus:ring-blue-100 dark:focus:ring-brand-accent/20 outline-none transition-all duration-300 text-lg placeholder-gray-400 bg-white dark:bg-brand-card/80 dark:backdrop-blur-md text-gray-800 dark:text-white"
          placeholder={isApiEnabled ? "Search for a destination..." : "Enter destination (e.g. Paris)..."}
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <button 
            onClick={handleManualSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2.5 transition-colors shadow-md"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SearchBar;
