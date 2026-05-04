import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Calendar, DollarSign, MapPin, Users, Star, Cloud, Sun, CloudRain, Sparkles, Clock, Coffee, CheckCircle2, Map } from "lucide-react";
import tourData from "../assets/data/tour.js";
import { AppContext } from "../context/AppContext";


const TourDetails = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const tour = tourData.find((tour) => tour.id === id);

  if (!tour) return <div className="text-center py-12">Tour not found</div>;

  const {
    photo,
    title,
    desc,
    price,
    reviews,
    city,
    distance,
    maxGroupSize,
    availableDates,
    avgRating,
  } = tour;

  const [selectedDate, setSelectedDate] = useState("");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const renderStars = (rating) => {
    const totalStars = 5;
    return Array.from({ length: totalStars }, (_, i) => (
      <Star
        key={i}
        size={18}
        className={`${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  // --- Live Weather Component for Customers ---
  const LiveWeather = ({ lat, long }) => {
    const [weather, setWeather] = useState(null);

    useEffect(() => {
      if (lat && long) {
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true`)
          .then(res => res.json())
          .then(data => setWeather(data.current_weather))
          .catch(err => console.error("Weather error:", err));
      }
    }, [lat, long]);

    if (!weather) return (
      <div className="bg-white/80 dark:bg-gray-800/80 p-5 rounded-xl shadow border border-white/20 dark:border-gray-700 animate-pulse">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 w-20 mb-2 rounded"></div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 w-16 rounded"></div>
      </div>
    );

    const getWeatherIcon = (code) => {
      if (code <= 3) return <Sun size={24} className="text-amber-500" />;
      if (code <= 67) return <Cloud size={24} className="text-blue-400" />;
      return <CloudRain size={24} className="text-indigo-500" />;
    };

    const getConditionText = (code) => {
      if (code <= 3) return "Clear Sky";
      if (code <= 67) return "Cloudy";
      return "Rainy";
    };

    return (
      <div className="bg-white/80 dark:bg-gray-800/80 p-5 rounded-xl shadow border border-white/20 dark:border-gray-700 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold text-gray-700 dark:text-gray-400">Live Weather</span>
          {getWeatherIcon(weather.weathercode)}
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {Math.round(weather.temperature)}°C
          </p>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {getConditionText(weather.weathercode)}
          </span>
        </div>
      </div>
    );
  };

  // --- AI Itinerary Generator Logic ---
  const [itinerary, setItinerary] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateItinerary = () => {
    setIsGenerating(true);
    // Simulate API delay for AI generation
    setTimeout(() => {
      const generatedPlan = [
        {
          day: 1,
          title: "Arrival & Local Exploration",
          activities: [
            "Arrive and check-in to your premium hotel",
            "Relax and freshen up after your journey",
            `Evening walk around the local markets of ${city.split(',')[0]}`,
            "Welcome dinner featuring authentic local cuisine"
          ]
        },
        {
          day: 2,
          title: "Sightseeing & Adventure",
          activities: [
            "Early morning breakfast at the hotel",
            `Guided tour of ${title}'s main attractions`,
            "Lunch at a highly-rated local restaurant",
            "Afternoon adventure activities or cultural immersion"
          ]
        },
        {
          day: 3,
          title: "Leisure & Departure",
          activities: [
            "Free time for shopping and collecting souvenirs",
            "Visit a popular local cafe or viewpoint",
            "Check-out from the hotel",
            "Transfer to airport/station for departure"
          ]
        }
      ];
      setItinerary(generatedPlan);
      setIsGenerating(false);
    }, 2500); // 2.5 second delay to feel like real AI processing
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Hero Image */}
        <div className="relative h-96 md:h-[500px] overflow-hidden rounded-3xl shadow-lg">
          <img
            src={photo}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <h1 className="text-3xl md:text-5xl font-bold mb-2">{title}</h1>
            <div className="flex items-center space-x-4 text-sm md:text-lg">
              <div className="flex items-center space-x-1">
                <MapPin size={18} />
                <span>{city}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar size={18} />
                <span>{availableDates.length} Dates</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users size={18} />
                <span>Max {maxGroupSize}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Overview Section */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Tour Info */}
          <div className="space-y-6">
            <div className="text-xl text-gray-800 dark:text-gray-300 leading-relaxed">{desc}</div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Price */}
              <div className="bg-white/80 dark:bg-gray-800/80 p-5 rounded-xl shadow border border-white/20 dark:border-gray-700">
                <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-400 mb-2">
                  <DollarSign size={20} />
                  <span className="font-semibold">Price</span>
                </div>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ₹{price.toLocaleString()}
                </p>
              </div>

              {/* Distance */}
              <div className="bg-white/80 dark:bg-gray-800/80 p-5 rounded-xl shadow border border-white/20 dark:border-gray-700">
                <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-400 mb-2">
                  <MapPin size={20} />
                  <span className="font-semibold">Distance</span>
                </div>
                <p className="text-xl text-gray-800 dark:text-gray-200">{distance} km away</p>
              </div>

              {/* Live Weather */}
              <LiveWeather lat={tour.lat} long={tour.long} />
            </div>

            {/* Date Selector */}
            <div>
              <label className="block text-gray-800 dark:text-gray-200 font-semibold mb-2">
                <Calendar className="inline mr-2 text-blue-600 dark:text-blue-400" size={18} />
                Choose Date
              </label>
              <input
                type="date"
                required
                min={new Date().toISOString().split("T")[0]}
                value={selectedDate}
                onChange={handleDateChange}
                className="w-full p-3 rounded-xl border bg-white/70 dark:bg-gray-800/70 dark:border-gray-600 shadow text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-600 transition"
              />
            </div>

            {/* Booking Button */}
            <button
              onClick={() => {
                scrollTo(0, 0);
                if (!user) {
                  navigate("/login");
                } else if (!selectedDate) {
                  alert("Please select a date first");
                } else {
                  navigate("/booking", { state: { tour, selectedDate } });
                }
              }}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold shadow hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              🎉 Book This Tour
            </button>

            {/* 360 Virtual Tour Section */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <Map className="text-blue-500" />
                    360° Virtual Experience
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Look around and explore the destination before you go!</p>
                </div>
              </div>
              
              <div className="rounded-2xl overflow-hidden shadow-lg border border-white/20 dark:border-gray-700 relative group bg-black">
                {/* Overlay instruction */}
                <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-xs font-bold pointer-events-none flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                  <span>👆</span> Drag to look around
                </div>
                
                {/* Pannellum iframe (No API Key Required) */}
                <iframe 
                  width="100%" 
                  height="400" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight="0" 
                  marginWidth="0" 
                  src={`https://cdn.pannellum.org/2.5/pannellum.htm#panorama=${encodeURIComponent(tour.panorama)}&autoLoad=true`}
                  className="w-full h-[400px]"
                  title="360 Virtual Tour"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            {/* AI Itinerary Section */}
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                    <Sparkles className="text-blue-500" />
                    AI Itinerary Planner
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Get a personalized day-by-day travel plan</p>
                </div>
                {!itinerary && !isGenerating && (
                  <button 
                    onClick={generateItinerary}
                    className="px-4 py-2 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-bold rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2"
                  >
                    Generate
                  </button>
                )}
              </div>

              {isGenerating && (
                <div className="p-8 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl flex flex-col items-center justify-center border border-blue-100 dark:border-blue-900/30">
                  <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-blue-600 dark:text-blue-400 font-medium animate-pulse">Our AI is crafting the perfect plan for you...</p>
                </div>
              )}

              {itinerary && !isGenerating && (
                <div className="space-y-4">
                  {itinerary.map((day, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white px-3 py-1 rounded-lg font-black text-sm">
                          Day {day.day}
                        </div>
                        <h4 className="font-bold text-gray-800 dark:text-gray-100">{day.title}</h4>
                      </div>
                      <ul className="space-y-3">
                        {day.activities.map((act, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                            <span className="mt-0.5"><CheckCircle2 size={16} className="text-emerald-500" /></span>
                            {act}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <button 
                    onClick={generateItinerary}
                    className="w-full mt-4 py-3 border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Regenerate Plan
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Reviews */}
          <div className="bg-white/90 dark:bg-gray-800/90 rounded-xl p-6 shadow space-y-6 border border-white/20 dark:border-gray-700">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                Customer Reviews
              </h3>
              <div className="flex items-center space-x-2">
                <div className="flex">{renderStars(Math.round(avgRating))}</div>
                <span className="text-gray-600 dark:text-gray-400">{avgRating} stars</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mt-1">{reviews.length} reviews</p>
            </div>

            <div className="space-y-4">
              {reviews.map((review, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border dark:border-gray-600 shadow-sm"
                >
                  <div className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                    {review.name}
                  </div>
                  <div className="flex mb-2">
                    {renderStars(Math.round(review.rating))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourDetails;
