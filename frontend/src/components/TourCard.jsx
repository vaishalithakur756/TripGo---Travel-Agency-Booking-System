import React, { useState, useEffect } from "react";
import { MapPin, Star, ArrowRight, Cloud, Sun, CloudRain } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const TourCard = ({ tour }) => {
  const { id, title, photo, price, featured, city, avgRating, reviews } = tour;
  const navigate = useNavigate();

  const totalRating = avgRating || 0;
  const reviewCount = reviews?.length || 0;

  // 3D Tilt state
  const [rotateX, setRotateX] = React.useState(0);
  const [rotateY, setRotateY] = React.useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5; // Max 5 degrees
    const rotateY = ((x - centerX) / centerX) * 5;
    setRotateX(rotateX);
    setRotateY(rotateY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // --- Compact Weather Badge for Card ---
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (tour.lat && tour.long) {
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${tour.lat}&longitude=${tour.long}&current_weather=true`)
        .then(res => res.json())
        .then(data => setWeather(data.current_weather))
        .catch(err => console.error("Weather fetch error:", err));
    }
  }, [tour.lat, tour.long]);

  const getWeatherIcon = (code) => {
    if (code <= 3) return <Sun size={14} className="text-amber-500" />;
    if (code <= 67) return <Cloud size={14} className="text-blue-400" />;
    return <CloudRain size={14} className="text-indigo-500" />;
  };

  return (
    <div 
      className="perspective-1000 h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="group relative bg-white dark:bg-brand-card rounded-3xl shadow-lg border border-gray-100 dark:border-white/10 flex flex-col h-full overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 dark:hover:shadow-brand-accent/20 transition-all duration-300 transform-gpu"
        animate={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Image Section */}
        <div className="relative h-64 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={photo}
              alt={title}
              className="w-full h-full object-cover transform group-hover:scale-125 transition-transform duration-1000 ease-out animate-ken-burns"
            />
          </div>
          
          {featured && (
            <div className="absolute top-4 left-4 z-10">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wide">
                Featured
              </span>
            </div>
          )}

          {/* Weather Badge */}
          {weather && (
            <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full shadow-lg">
              {getWeatherIcon(weather.weathercode)}
              <span className="text-xs font-bold text-white">
                {Math.round(weather.temperature)}°C
              </span>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 z-10" />
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-grow relative z-10">
          {/* Location & Rating Row */}
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm font-medium">
              <MapPin className="w-4 h-4 mr-1 text-blue-500" />
              <span className="group-hover:text-blue-600 transition-colors duration-300">
                {city}
              </span>
            </div>
            <div className="flex items-center bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 rounded-lg">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-current mr-1" />
              <span className="text-gray-700 dark:text-gray-300 font-bold text-sm">
                {totalRating}
                {reviewCount > 0 && (
                  <span className="text-gray-400 font-normal ml-1">
                    ({reviewCount})
                  </span>
                )}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 line-clamp-2 hover:text-blue-600 transition-colors duration-300">
            <Link to={`/tours/${id}`}>{title}</Link>
          </h3>

          {/* Spacer to push footer down */}
          <div className="flex-grow" />

          {/* Footer: Price & Action */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700 mt-2">
            <div>
              <span className="text-gray-400 text-xs uppercase font-semibold">
                Starts from
              </span>
              <div className="flex items-end">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ₹{price.toLocaleString()}
                </span>
                <span className="text-gray-400 text-sm mb-1 ml-1"> / person</span>
              </div>
            </div>

            <motion.button
              onClick={() => navigate(`/tours/${id}`)}
              className="bg-blue-50 dark:bg-brand-hover hover:bg-blue-100 dark:hover:bg-brand-accent/20 text-blue-600 dark:text-brand-accent p-3 rounded-full transition-colors duration-300 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-brand-accent dark:group-hover:text-white shadow-sm"
              whileTap={{ scale: 0.95 }}
              aria-label="View Tour Details"
            >
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TourCard;
