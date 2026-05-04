import React from "react";
import { Mail, Phone, MapPin, ShieldCheck, Users, Star, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const About = () => {
  const teamMembers = [
    {
      name: "Vaishali Thakur",
      title: "Owner & Founder",
      gradient: "from-blue-600 via-indigo-600 to-violet-700",
      icon: <ShieldCheck className="w-6 h-6 text-white/90" />,
      initials: "VT",
    },
    {
      name: "Megha Tyagi",
      title: "Travel Consultant",
      gradient: "from-fuchsia-600 via-pink-600 to-rose-700",
      icon: <Users className="w-6 h-6 text-white/90" />,
      initials: "MT",
    },
    {
      name: "Ritika Yadav",
      title: "Travel Specialist",
      gradient: "from-amber-500 via-orange-600 to-red-700",
      icon: <Star className="w-6 h-6 text-white/90" />,
      initials: "RY",
    },
    {
      name: "Khushi Verma",
      title: "Support Associate",
      gradient: "from-emerald-500 via-teal-600 to-cyan-700",
      icon: <Headphones className="w-6 h-6 text-white/90" />,
      initials: "KV",
    },
  ];

  return (
    <div className="about-page bg-white dark:bg-gray-900 transition-colors duration-300">
      <section
        className="about-header text-center py-24 bg-cover bg-center relative overflow-hidden"
        style={{
          backgroundImage:
            "url(https://img.freepik.com/free-photo/travel-concept-with-landmarks_23-2149153256.jpg?t=st=1734459512~exp=1734463112~hmac=956199774261d513cea7b1861f7343dcc4bcdc9298fbcf1c82e3028ab2da7f18&w=1800)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30"></div>
        <motion.h1
          className="text-white text-5xl font-extrabold relative z-10 tracking-tight"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Welcome to <span className="text-blue-400 drop-shadow-lg">TripGo</span>
        </motion.h1>
        <motion.p
          className="text-gray-200 mt-6 text-xl relative z-10 max-w-2xl mx-auto font-medium"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Your Trusted Travel Agency for Seamless & Unforgettable Booking Experiences
        </motion.p>
      </section>

      <section className="about-intro py-20 px-4 bg-gray-50 dark:bg-gray-800">
        <motion.div
          className="container mx-auto text-center max-w-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl font-extrabold mb-6 text-gray-900 dark:text-gray-100"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            About <span className="text-blue-600 dark:text-blue-400">TripGo</span>
          </motion.h2>
          <motion.p
            className="text-xl leading-relaxed text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            TripGo is a leading travel agency offering personalized booking
            experiences to help travelers plan their perfect vacation. With a
            wide range of tours, activities, and accommodations, we make your
            travel dreams come true.
          </motion.p>
        </motion.div>
      </section>

      <div className="bg-white dark:bg-gray-900 h-px w-full opacity-10"></div>

      <section className="our-mission py-20 bg-white dark:bg-gray-900">
        <motion.div
          className="container mx-auto text-center max-w-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl font-extrabold mb-6 text-gray-900 dark:text-gray-100"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Our <span className="text-blue-600 dark:text-blue-400">Mission</span>
          </motion.h2>
          <motion.p
            className="text-xl leading-relaxed text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Our mission is to provide seamless, reliable, and hassle-free travel
            booking services that empower our customers to explore the world
            with ease. We strive to offer exceptional customer service and the
            best travel deals.
          </motion.p>
        </motion.div>
      </section>

      <section className="why-choose-us py-20 bg-gray-50 dark:bg-gray-800">
        <motion.div
          className="container mx-auto text-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl font-extrabold mb-12 text-gray-900 dark:text-gray-100"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Why Choose <span className="text-blue-600 dark:text-blue-400">Us?</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                img: "https://img.freepik.com/free-photo/young-woman-sitting-coffee-table-with-laptop-home-working-on-projects_1150-18219.jpg?w=1380&t=st=1689821537~exp=1689822137~hmac=ea537998d858e2d68fa85c2165e8ac9c07eab70f89db67d943e48a3e84665e13",
                title: "Professional Service",
                desc: "We offer expert assistance and personalized guidance to ensure your trip is perfectly planned.",
              },
              {
                img: "https://img.freepik.com/free-photo/exotic-sunset-beach-ideal-relaxing-place_1150-18313.jpg?w=1380&t=st=1689821972~exp=1689822572~hmac=e4d945a3c49b09012d44a39b1b4b3a22cc2b6f700f9735360b171a320c2f29d5",
                title: "Unique Destinations",
                desc: "We curate exclusive travel packages to unique destinations across the world, ensuring a one-of-a-kind experience.",
              },
              {
                img: "https://img.freepik.com/free-photo/tourist-enjoying-luxury-resort-terrace-with-beautiful-view_1150-18335.jpg?w=1380&t=st=1689822102~exp=1689822702~hmac=573d74584f5e647b90fcbd2e91c8a7f313e0b3f438742970de8763fc7be2f215",
                title: "Affordable Prices",
                desc: "We ensure our customers get the best value for their money, offering competitive rates for every trip.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="group p-6 rounded-3xl bg-white dark:bg-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
              >
                <div className="overflow-hidden rounded-2xl mb-6 shadow-md">
                  <img
                    className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    src={item.img}
                    alt={item.title}
                  />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-gray-100">{item.title}</h3>
                <p className="text-lg text-gray-600 dark:text-gray-300">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="our-team py-24 bg-white dark:bg-gray-900 overflow-hidden">
        <motion.div
          className="container mx-auto text-center px-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl font-extrabold mb-6 text-gray-900 dark:text-gray-100"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Meet Our <span className="text-blue-600 dark:text-blue-400">Team</span>
          </motion.h2>
          <p className="text-xl mb-16 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Our team is dedicated to making your travel experiences unforgettable. We are experts in travel planning and passionate about helping you discover the best destinations.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((item, index) => (
              <motion.div
                key={index}
                className="group relative bg-gray-50 dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-lg border border-gray-100 dark:border-white/5 hover:bg-white dark:hover:bg-gray-750 transition-all duration-500 hover:shadow-2xl flex flex-col items-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
              >
                {/* Stylized Avatar Replacement */}
                <div className="relative mb-8 group-hover:scale-110 transition-transform duration-500">
                  {/* Decorative Glow */}
                  <div className={`absolute -inset-4 bg-gradient-to-tr ${item.gradient} opacity-20 group-hover:opacity-40 blur-2xl rounded-full transition-all duration-500`}></div>
                  
                  {/* Initials Circle */}
                  <div className={`relative w-32 h-32 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center text-4xl font-extrabold text-white shadow-xl transform transition-transform duration-500 border-4 border-white/20 dark:border-gray-800/20`}>
                    <span className="drop-shadow-md">{item.initials}</span>
                    
                    {/* Floating Icon Decoration */}
                    <div className="absolute -bottom-2 -right-2 bg-white dark:bg-gray-950 p-3 rounded-2xl shadow-lg border border-gray-100 dark:border-white/10 group-hover:scale-110 transition-all duration-500">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 bg-blue-500/10 blur rounded-2xl"></div>
                      <div className="relative">
                        {/* We use a color relevant to the gradient but fallback to blue */}
                        {React.cloneElement(item.icon, { className: `w-6 h-6 text-gray-800 dark:text-gray-100` })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className={`font-semibold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full bg-gradient-to-r ${item.gradient} text-white shadow-sm inline-block mb-4`}>
                    {item.title}
                  </p>
                  <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 mx-auto rounded-full group-hover:w-24 group-hover:bg-blue-500 transition-all duration-500"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="contact-info py-16 bg-gray-50 dark:bg-gray-800 text-center">
        <motion.div
          className="container mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Get in <span className="text-blue-500">Touch</span>
          </motion.h2>
          <p className="text-lg mb-4 text-gray-600 dark:text-gray-300">
            Have any questions or need help with your booking? We're here to
            assist you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mail className="w-8 h-8 mb-4 text-blue-500" />,
                title: "Email",
                content: "contact@tripgo.com",
              },
              {
                icon: <Phone className="w-8 h-8 mb-4 text-blue-500" />,
                title: "Phone",
                content: "+91 9568944579",
              },
              {
                icon: <MapPin className="w-8 h-8 mb-4 text-blue-500" />,
                title: "Address",
                content: "Ghaziabad, India",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center p-6 bg-white dark:bg-gray-700 rounded-xl shadow-sm"
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ delay: index * 0.2 }}
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.content}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <a
              href="mailto:contact@tripgo.com"
              className="inline-block px-8 py-3 bg-white dark:bg-gray-700 text-blue-500 dark:text-blue-400 rounded-full font-semibold hover:bg-blue-50 dark:hover:bg-gray-600 transition duration-300 shadow-md"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
