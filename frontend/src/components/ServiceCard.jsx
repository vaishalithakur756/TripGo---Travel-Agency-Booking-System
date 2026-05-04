import React from "react";
import { motion } from "framer-motion";

const ServiceCard = ({ item }) => {
  return (
    <motion.div
      className="bg-white/40 dark:bg-gray-800/40 backdrop-blur-lg shadow-xl shadow-blue-500/5 rounded-3xl overflow-hidden border border-white/50 dark:border-gray-700/50 p-6 flex items-start space-x-4 transition-all duration-300"
      whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.6)" }}
    >
      <motion.div
        className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400"
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-3xl">{item.icon}</span>
      </motion.div>
      <div>
        <h5 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          {item.title}
        </h5>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
