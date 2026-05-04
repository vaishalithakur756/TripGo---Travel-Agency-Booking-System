import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import useBooking from "../hooks/useCreateBooking";
import { usePlacesWidget } from "react-google-autocomplete";
import { Sparkles, CheckCircle2 } from "lucide-react";
import Recommendations from "../components/Recommendations";

const Booking = () => {
  const location = useLocation();
  const { tour, selectedDate } = location.state || {};

  // Early block render if data missing
  if (!tour) return null;

  const { title = "" } = tour;

  const { formData, totalPrice, isSubmitting, handleChange, handleMemberChange, handleSubmit, setFormData } =
    useBooking(tour, selectedDate);
  
  // Create a stable ref for options to avoid re-renders
  const placesOptions = useRef({
      types: ["geocode", "establishment"],
  });

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isApiEnabled = apiKey && apiKey !== "YOUR_GOOGLE_MAPS_API_KEY";

  const { ref: materialRef } = usePlacesWidget({
    apiKey: apiKey,
    onPlaceSelected: (place) => {
      setFormData((prev) => ({
        ...prev,
        location: place.formatted_address,
      }));
    },
    options: placesOptions.current,
  });

  // --- AI Itinerary Generator Logic ---
  const [itinerary, setItinerary] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateItinerary = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const generatedPlan = [
        {
          day: 1,
          title: "Arrival & Local Exploration",
          activities: [
            "Arrive and check-in to your premium hotel",
            "Relax and freshen up after your journey",
            `Evening walk around the local markets of ${tour.city?.split(',')[0] || 'the city'}`,
            "Welcome dinner featuring authentic local cuisine"
          ]
        },
        {
          day: 2,
          title: "Sightseeing & Adventure",
          activities: [
            "Early morning breakfast at the hotel",
            `Guided tour of ${tour.title}'s main attractions`,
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
    }, 2500);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const formFieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const memberCardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      y: -20,
      transition: { duration: 0.3 }
    }
  };

  const staggerChildren = {
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const priceCardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Book Your Adventure
          </motion.h1>
          <motion.p
            className="text-gray-600 dark:text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Complete your booking for{" "}
            <span className="font-semibold text-blue-600">{title}</span>
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <motion.div
            className="lg:col-span-2"
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
          >
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700 p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Section 1: Contact Information */}
                <section>
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                    Contact Information
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name || ""}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100"
                        placeholder="Your full name"
                        required
                      />
                    </motion.div>
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email || ""}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100"
                        placeholder="your@email.com"
                        required
                      />
                    </motion.div>
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone || ""}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100"
                        placeholder="+91 00000 00000"
                        required
                      />
                    </motion.div>
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Address *
                      </label>
                      <input
                        ref={isApiEnabled ? materialRef : null}
                        type="text"
                        name="location"
                        value={formData.location || ""}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100"
                        placeholder="Enter your location"
                        required
                      />
                    </motion.div>
                  </div>
                </section>

                {/* Section 2: Booking Details */}
                <section>
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                    Booking Details
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Travel Date *
                      </label>
                      <input
                        type="date"
                        name="bookAt"
                        min={new Date().toISOString().split("T")[0]}
                        value={formData.bookAt || ""}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100"
                        required
                      />
                    </motion.div>
                    <motion.div variants={formFieldVariants} className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Number of Travelers (Max 20)
                      </label>
                      <div className="flex items-center space-x-4">
                        <button
                          type="button"
                          onClick={() => {
                            const current = parseInt(formData.travelers || 1, 10);
                            if (current > 1) {
                              handleChange({ target: { name: "travelers", value: current - 1 } });
                            }
                          }}
                          className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-600 dark:text-gray-300 transition-colors border-2 border-transparent hover:border-blue-400"
                        >
                          <span className="text-2xl font-bold">−</span>
                        </button>
                        <div className="flex-1 relative">
                          <input
                            type="number"
                            name="travelers"
                            min="1"
                            max="20"
                            value={formData.travelers}
                            readOnly
                            className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 text-center font-bold text-xl text-gray-800 dark:text-gray-100 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <div className="absolute right-4 top-4 text-gray-400 opacity-50">👥</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const current = parseInt(formData.travelers || 1, 10);
                            if (current < 20) {
                              handleChange({ target: { name: "travelers", value: current + 1 } });
                            }
                          }}
                          className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-900 text-gray-600 dark:text-gray-300 transition-colors border-2 border-transparent hover:border-blue-400"
                        >
                          <span className="text-2xl font-bold">+</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </section>

                {/* Section 3: Traveler Details */}
                <section>
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6 flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                    Traveler Details
                  </h2>
                  <div className="space-y-6">
                    {formData.members.map((member, index) => (
                      <motion.div
                        key={index}
                        variants={memberCardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="p-6 bg-blue-50/50 dark:bg-gray-700/30 rounded-2xl border border-blue-100 dark:border-gray-600"
                      >
                        <h3 className="text-lg font-medium text-blue-800 dark:text-blue-300 mb-4 flex items-center justify-between">
                          <span>Traveler {index + 1}</span>
                          {index === 0 && <span className="text-xs bg-blue-200 dark:bg-blue-900 px-2 py-1 rounded-full">Primary</span>}
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</label>
                            <input
                              type="text"
                              name="name"
                              placeholder="Full Name"
                              value={member.name}
                              onChange={(e) => handleMemberChange(index, e)}
                              className="w-full p-3 border border-gray-200 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-blue-500 transition-all"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Age</label>
                            <input
                              type="number"
                              name="age"
                              placeholder="Age"
                              value={member.age}
                              onChange={(e) => handleMemberChange(index, e)}
                              className="w-full p-3 border border-gray-200 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-blue-500 transition-all"
                              required
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Gender</label>
                            <select
                              name="gender"
                              value={member.gender}
                              onChange={(e) => handleMemberChange(index, e)}
                              className="w-full p-3 border border-gray-200 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-blue-500 transition-all"
                              required
                            >
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID Proof Number (Aadhar/Passport)</label>
                            <input
                              type="text"
                              name="idProof"
                              placeholder="ID Proof Number"
                              value={member.idProof}
                              onChange={(e) => handleMemberChange(index, e)}
                              className="w-full p-3 border border-gray-200 dark:border-gray-500 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:border-blue-500 transition-all"
                              required
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                <motion.div variants={formFieldVariants} className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests || ""}
                    onChange={handleChange}
                    rows="3"
                    className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 transition-all text-gray-800 dark:text-gray-100 resize-none"
                    placeholder="Any dietary requirements, accessibility needs..."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg transition-all duration-300 transform ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:scale-[1.02] shadow-xl"
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Confirm Booking"
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>


          {/* Price Summary Sidebar */}
          <motion.div
            className="lg:col-span-1"
            variants={priceCardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="sticky top-8">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700 p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-sm font-bold">₹</span>
                  </div>
                  Booking Summary
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Tour</span>
                    <span className="font-semibold text-gray-800 text-right text-sm">
                      {title}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold text-gray-800 text-right text-sm">
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Price per person</span>
                    <span className="font-semibold text-gray-800">
                      ₹{tour.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-gray-600">Travelers</span>
                    <span className="font-semibold text-gray-800">
                      {formData.travelers}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg px-4 border-2 border-blue-200">
                    <span className="text-lg font-bold text-gray-800">
                      Total Amount
                    </span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI Itinerary Section */}
        <motion.div
          className="mt-8 mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700 p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <Sparkles className="text-blue-500" />
                AI Itinerary Planner
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Get a personalized day-by-day travel plan before you book!</p>
            </div>
            {!itinerary && !isGenerating && (
              <button 
                type="button"
                onClick={generateItinerary}
                className="px-6 py-3 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors flex items-center gap-2 shadow-sm border border-blue-100 dark:border-blue-800"
              >
                Generate Free Plan
              </button>
            )}
          </div>

          {isGenerating && (
            <div className="p-8 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl flex flex-col items-center justify-center border border-blue-100 dark:border-blue-900/30">
              <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
              <p className="text-blue-600 dark:text-blue-400 font-medium animate-pulse">Our AI is crafting the perfect plan for your trip to {tour.city?.split(',')[0]}...</p>
            </div>
          )}

          {itinerary && !isGenerating && (
            <div className="grid md:grid-cols-3 gap-6">
              {itinerary.map((day, index) => (
                <div key={index} className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-600">
                  <div className="flex items-center gap-3 mb-4 border-b border-gray-100 dark:border-gray-600 pb-3">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white px-3 py-1 rounded-lg font-black text-sm">
                      Day {day.day}
                    </div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm">{day.title}</h4>
                  </div>
                  <ul className="space-y-3">
                    {day.activities.map((act, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300 text-sm">
                        <span className="mt-0.5"><CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" /></span>
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Destination Recommendations */}
        {tour?.city && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Recommendations city={tour.city} />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Booking;
