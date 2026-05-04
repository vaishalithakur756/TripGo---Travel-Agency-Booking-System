import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, MapPin, Calendar, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import tours from "../assets/data/tour"; 

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [lastResults, setLastResults] = useState([]);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! 👋 I'm your TripGo AI Guide. Tell me what kind of trip you're looking for (e.g., 'beaches', 'mountains', 'Europe', 'cheap trips')!",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    setMessages((prev) => [...prev, { type: "user", text: inputText }]);
    const userInput = inputText.toLowerCase();
    setInputText("");

    setTimeout(() => {
      const response = processInput(userInput);
      setMessages((prev) => [...prev, ...response]);
    }, 600);
  };

  const processInput = (input) => {
    let responses = [];

    // 1. Context: "Too costly" / "Cheaper"
    if ((input.includes("cost") || input.includes("expensive") || input.includes("cheaper")) && lastResults.length > 0) {
        // Find the minimum price in the last results
        const minPrice = Math.min(...lastResults.map(t => t.price));
        // Filter for tours cheaper than the cheapest displayed OR cheaper than a heuristic percentage
        const cheaperTours = tours.filter(t => t.price < minPrice * 0.9); // 10% cheaper minimum
        
        if (cheaperTours.length > 0) {
            setLastResults(cheaperTours);
            return [
                { type: "bot", text: `I found ${cheaperTours.length} cheaper options for you:` },
                ...cheaperTours.slice(0, 3).map(t => ({ type: "tour-card", data: t }))
            ];
        } else {
            return [{ type: "bot", text: "I'm sorry, those were already some of our best value options. Maybe try a shorter trip?" }];
        }
    }

    // 2. Check for Greetings / General Conversational Inputs
    const greetings = ["hi", "hello", "hey", "hola", "greetings"];
    if (greetings.some(word => input.includes(word))) {
      return [{ type: "bot", text: "Hello! Ready to explore? Tell me your budget or preferred destination (Europe, Asia, etc.)!" }];
    }

    if (input.includes("help") || input.includes("assist")) {
      return [{ 
        type: "bot", 
        text: "I can help you find tours! Try saying:\n- 'Trip to Europe'\n- 'Beaches in Asia'\n- 'Under $15000'" 
      }];
    }
  
    // 3. Budget Logic
    let maxBudget = Infinity;
    const budgetMatch = input.match(/(\d+)/); // simple number extraction
    if ((input.includes("under") || input.includes("budget") || input.includes("cheap")) && budgetMatch) {
        maxBudget = parseInt(budgetMatch[0]);
    } else if (input.includes("cheap")) {
        maxBudget = 15000; // Updated heuristic for "cheap" based on data
    }

    // 4. Keyword & Tag Matching
    let matchedTours = new Set();
    
    // Direct matches in Title, City, or Keywords array
    tours.forEach(tour => {
        const searchText = (tour.title + " " + tour.city + " " + (tour.desc || "") + " " + (tour.keywords?.join(" ") || "")).toLowerCase();
        
        // Multi-word exact match check (e.g. "swiss alps")
        if (searchText.includes(input)) {
             matchedTours.add(tour);
        } else {
            // Check individual words if input is complex
            const inputWords = input.split(" ").filter(w => w.length > 3); // Ignore small words
            if (inputWords.length > 0 && inputWords.every(word => searchText.includes(word))) {
                matchedTours.add(tour);
            }
        }
    });

    // Convert Set to Array and Apply Filters (Budget)
    let finalResults = Array.from(matchedTours).filter(tour => tour.price <= maxBudget);
    
    // Update Context
    setLastResults(finalResults);

    // 5. Response Generation
    if (finalResults.length > 0) {
      responses.push({ type: "bot", text: `I found ${finalResults.length} trips matching your criteria:` });
      finalResults.slice(0, 3).forEach(tour => {
        responses.push({ type: "tour-card", data: tour });
      });
      if (finalResults.length > 3) {
           responses.push({ type: "bot", text: `...and ${finalResults.length - 3} more! Check the 'Tours' page.` });
      }
    } else {
        // Smart Fallbacks
        if (maxBudget < 10000) { 
             responses.push({ type: "bot", text: "Our tours start around $12,000. Try increasing your budget slightly for more options!" });
        } else {
             responses.push({ type: "bot", text: "I couldn't find a perfect match. Try broadening your search, like asking for 'Asian countries' or 'Europe'." });
        }
    }

    return responses;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-96 max-w-[90vw] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col"
            style={{ maxHeight: "600px", height: "500px" }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                   ✨
                </div>
                <div>
                  <h3 className="font-bold text-sm">TripGo AI Guide</h3>
                  <p className="text-xs text-blue-100 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50">
              {messages.map((msg, idx) => (
                <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.type === "tour-card" ? (
                    <div 
                        className="bg-white dark:bg-gray-800 p-3 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 max-w-[85%] cursor-pointer hover:shadow-lg transition-all"
                        onClick={() => {
                            navigate(`/tours/${msg.data._id}`);
                            setIsOpen(false);
                        }}
                    >
                        <img 
                            src={msg.data.photo} 
                            alt={msg.data.title} 
                            className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                        <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm mb-1">{msg.data.title}</h4>
                        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                             <span className="flex items-center"><MapPin size={12} className="mr-1"/> {msg.data.city}</span>
                             <span className="font-bold text-blue-600 dark:text-blue-400">${msg.data.price}</span>
                        </div>
                    </div>
                  ) : (
                    <div
                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.type === "user"
                            ? "bg-blue-600 text-white rounded-br-none shadow-md"
                            : "bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-bl-none shadow-sm"
                        }`}
                    >
                        {msg.text}
                    </div>
                  )}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center space-x-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask for a trip..."
                  className="flex-1 p-2 bg-gray-100 dark:bg-gray-700 rounded-xl border-none focus:ring-2 focus:ring-blue-500/50 outline-none text-sm transition-all text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all transform hover:scale-105"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 relative group"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        
        {!isOpen && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce">
                1
            </span>
        )}
        
        {/* Tooltip */}
        {!isOpen && (
            <div className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 bg-white text-gray-800 px-4 py-2 rounded-xl shadow-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Need help planning? 🌍
                <div className="absolute right-[-6px] top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rotate-45"></div>
            </div>
        )}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
