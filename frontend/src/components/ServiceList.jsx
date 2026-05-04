import React from "react";
import ServiceCard from "./ServiceCard";
import { Hotel, Plane, Pyramid, Users } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const services = [
  {
    icon: <Pyramid className="text-blue-500" />,
    title: "Guided Tour Packages",
    desc: "Discover handpicked destinations with our expertly curated tour packages. We offer everything from cultural heritage trips to scenic mountain escapes.",
  },
  {
    icon: <Users className="text-blue-500" />,
    title: "Flexible Group Booking",
    desc: "Traveling with family or friends? Our system lets you manage details for up to 20 travelers in a single booking with ease.",
  },
  {
    icon: <Plane className="text-blue-500" />,
    title: "Instant Digital Guides",
    desc: "Get immediate access to your digital invoices and personalized local recommendations to make your journey smoother.",
  },
];

const ServiceList = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((item, index) => (
        <motion.div
          key={index}
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: index * 0.2 }}
        >
          <ServiceCard item={item} />
        </motion.div>
      ))}
    </div>
  );
};

export default ServiceList;
