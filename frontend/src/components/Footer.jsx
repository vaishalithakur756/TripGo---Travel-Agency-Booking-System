import { Plane } from "lucide-react";
import { delay, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="flex items-center justify-between gap-4 py-3 mt-auto border-t border-gray-100 dark:border-white/10 bg-white dark:bg-brand-dark/90 backdrop-blur-md transition-colors duration-300"
    >
      <Link
        to="/"
        className="flex-shrink-0 group"
      >
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 group-hover:scale-105 transition-all duration-300">
            <Plane className="w-6 h-6 text-white transform group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent leading-none">
              TripGo
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400 font-medium ml-0.5">Explore</span>
          </div>
        </div>
      </Link>
      <p className="flex-1 border-l border-gray-400 dark:border-gray-600 pl-4 text-sm text-gray-500 dark:text-gray-400 max-sm:hidden">
        &copy; 2026 TripGo. All Rights Reserved. | Made with ❤️{" "}
        <span className="font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
          TripGo
        </span>
      </p>
      <div className="flex gap-2.5">
        <motion.img
          whileHover={{ scale: 1.1, rotate: 5 }}
          src={assets.facebook_icon}
          alt="facebook"
          width={35}
          className="cursor-pointer"
        />
        <motion.img
          whileHover={{ scale: 1.1, rotate: -5 }}
          src={assets.twitter_icon}
          alt="twitter"
          width={35}
          className="cursor-pointer"
        />
        <motion.img
          whileHover={{ scale: 1.1, rotate: 5 }}
          src={assets.instagram_icon}
          alt="instagram"
          width={35}
          className="cursor-pointer"
        />
      </div>
    </motion.footer>
  );
};

export default Footer;
