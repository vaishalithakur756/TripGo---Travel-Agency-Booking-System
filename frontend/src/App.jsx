import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import Tour from "./pages/Tour";
import TourDetails from "./pages/TourDetails";
import Login from "./pages/Login";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Booking from "./pages/Booking";
import Invoice from "./pages/Invoice";
import About from "./pages/About";
import ScrollToTop from "./components/ScrollToTop";
import MyBooking from "./pages/MyBooking";
import UserProfile from "./pages/UserProfile";
import ChatWidget from "./components/ChatWidget";
import ErrorBoundary from "./components/ErrorBoundary";
import AdminDashboard from "./pages/AdminDashboard";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen px-4 sm:px-8 md:px-10 lg:px-22 relative overflow-hidden">
      <ErrorBoundary>
        {/* Global Background Elements */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          {/* Main Glow - Blue/Indigo */}
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-500/20 dark:bg-brand-accent/20 rounded-full blur-[140px] animate-pulse-slow" />
          
          {/* Accent Glow - Purple/Violet */}
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/20 dark:bg-brand-purple/20 rounded-full blur-[140px] animate-pulse-slow delay-1000" />
          
          {/* Subtle Mid Glow - Cyan (Dark Mode Only) */}
          <div className="hidden dark:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
        </div>

        <ToastContainer theme="dark" position="bottom-right" autoClose={1000} />
        <Navbar />
        <ScrollToTop />
        <ChatWidget />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<Tour />} />
            <Route path="/about" element={<About />} />
            <Route path="/tours/:id" element={<TourDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/my-booking" element={<MyBooking />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </ErrorBoundary>
    </div>
  );
};

export default App;
