import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutDashboard, 
    Users, 
    IndianRupee, 
    Calendar, 
    TrendingUp, 
    ArrowUpRight,
    Search,
    Download,
    RefreshCcw,
    Filter,
    MoreVertical,
    CheckCircle2,
    Clock,
    AlertCircle,
    Cloud,
    Sun,
    CloudRain,
    Thermometer
} from 'lucide-react';
import tourData from '../assets/data/tour.js';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [activeView, setActiveView] = useState('analytics'); // 'analytics' or 'operations'
    const [searchTerm, setSearchTerm] = useState('');
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setRefreshing(true);
        try {
            const [statsRes, bookingsRes] = await Promise.all([
                axios.get(`${backendUrl}/api/admin/stats`),
                axios.get(`${backendUrl}/api/admin/bookings`)
            ]);
            setStats(statsRes.data);
            setBookings(bookingsRes.data.data);
            setLoading(false);
            setRefreshing(false);
        } catch (error) {
            console.error("Error fetching admin data:", error);
            setLoading(false);
            setRefreshing(false);
        }
    };

    const filteredBookings = bookings.filter(b => 
        b.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.tourTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b._id?.includes(searchTerm)
    );

    // Mock data for month names based on _id from backend
    const getMonthName = (monthNum) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[monthNum - 1] || 'Unknown';
    };

    // --- Weather Integration (No Key Required) ---
    const WeatherBadge = ({ tourTitle }) => {
        const [weather, setWeather] = useState(null);
        
        useEffect(() => {
            const tour = tourData.find(t => t.title === tourTitle);
            if (tour && tour.lat && tour.long) {
                fetch(`https://api.open-meteo.com/v1/forecast?latitude=${tour.lat}&longitude=${tour.long}&current_weather=true`)
                    .then(res => res.json())
                    .then(data => {
                        setWeather(data.current_weather);
                    })
                    .catch(err => console.error("Weather fetch error:", err));
            }
        }, [tourTitle]);

        if (!weather) return <div className="animate-pulse w-12 h-4 bg-gray-100 dark:bg-gray-800 rounded"></div>;

        const getWeatherIcon = (code) => {
            if (code <= 3) return <Sun size={12} className="text-amber-500" />;
            if (code <= 67) return <Cloud size={12} className="text-blue-400" />;
            return <CloudRain size={12} className="text-indigo-500" />;
        };

        return (
            <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800">
                {getWeatherIcon(weather.weathercode)}
                <span className="text-[10px] font-black text-gray-700 dark:text-gray-300">
                    {Math.round(weather.temperature)}°C
                </span>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
                <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-900 rounded-full animate-spin"></div>
                    <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-500 rounded-full animate-ping opacity-20"></div>
                </div>
                <p className="mt-4 font-bold text-gray-500 dark:text-gray-400 animate-pulse">Loading Admin Portal...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900/50 pt-28 pb-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto space-y-10">
                
                {/* Top Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl font-black text-gray-900 dark:text-white flex items-center gap-4">
                            <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/30 text-white">
                                <LayoutDashboard size={32} />
                            </div>
                            Management Console
                        </h1>
                    </motion.div>

                    {/* View Switcher / Tabs */}
                    <div className="flex bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700">
                        <button 
                            onClick={() => setActiveView('analytics')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all flex items-center gap-2 ${activeView === 'analytics' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <TrendingUp size={18} />
                            Analytics
                        </button>
                        <button 
                            onClick={() => setActiveView('operations')}
                            className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all flex items-center gap-2 ${activeView === 'operations' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
                        >
                            <Users size={18} />
                            Operations
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <button 
                            onClick={fetchData}
                            disabled={refreshing}
                            className={`p-4 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-blue-500 transition-all ${refreshing ? 'animate-spin' : 'hover:scale-110 active:scale-95'}`}
                        >
                            <RefreshCcw size={20} />
                        </button>
                        <button className="hidden md:flex items-center gap-2 px-6 py-3.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-bold shadow-2xl transition-all hover:scale-[1.02] active:scale-95">
                            <Download size={18} />
                            Export Reports
                        </button>
                    </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Gross Revenue', value: `₹${stats?.totalRevenue?.toLocaleString()}`, sub: 'Last 30 days', icon: <IndianRupee size={24} />, color: 'from-emerald-500 to-teal-600', trend: '+24%' },
                        { label: 'Confirmed Bookings', value: stats?.totalBookings, sub: 'Active tours', icon: <Calendar size={24} />, color: 'from-blue-500 to-indigo-600', trend: '+8%' },
                        { label: 'Total Travelers', value: (stats?.totalBookings || 0) * 2 + 5, sub: 'Registered manifest', icon: <Users size={24} />, color: 'from-purple-500 to-fuchsia-600', trend: '+15%' },
                        { label: 'Growth Rate', value: '18.4%', sub: 'Monthly avg', icon: <TrendingUp size={24} />, color: 'from-orange-500 to-rose-600', trend: 'Optimal' },
                    ].map((stat, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="relative group overflow-hidden bg-white dark:bg-gray-800 p-7 rounded-[2rem] shadow-xl border border-gray-100 dark:border-gray-700"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-[0.03] rounded-bl-full`}></div>
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-4 bg-gradient-to-br ${stat.color} text-white rounded-2xl shadow-lg`}>
                                    {stat.icon}
                                </div>
                                <div className="text-right">
                                    <span className="text-xs font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                                        {stat.trend}
                                    </span>
                                </div>
                            </div>
                            <h3 className="text-gray-400 dark:text-gray-500 text-xs font-black uppercase tracking-widest">{stat.label}</h3>
                            <p className="text-3xl font-black text-gray-900 dark:text-white mt-1">{stat.value}</p>
                            <p className="text-xs text-gray-400 mt-2 font-medium">{stat.sub}</p>
                        </motion.div>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeView === 'analytics' ? (
                        <motion.div 
                            key="analytics"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid lg:grid-cols-3 gap-8"
                        >
                            {/* Monthly Revenue Visualizer */}
                            <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                                <div className="flex items-center justify-between mb-10">
                                    <div>
                                        <h2 className="text-2xl font-black text-gray-900 dark:text-white">Revenue Distribution</h2>
                                        <p className="text-sm text-gray-500 mt-1">Monthly earnings breakdown by percentage.</p>
                                    </div>
                                    <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-2xl text-blue-600 font-bold text-xs">
                                        Overall Analytics
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row items-center justify-around gap-12">
                                    <div className="relative w-64 h-64 flex items-center justify-center group">
                                        <div className="absolute inset-0 bg-blue-500/20 blur-[40px] rounded-full group-hover:bg-purple-500/30 transition-all duration-700"></div>
                                        <div 
                                            className="w-full h-full rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform hover:scale-105 duration-700 relative z-10 border-4 border-white dark:border-gray-800"
                                            style={{
                                                background: `conic-gradient(
                                                    #3b82f6 0% 30%, 
                                                    #f43f5e 30% 55%, 
                                                    #fbbf24 55% 75%, 
                                                    #22c55e 75% 90%,
                                                    #8b5cf6 90% 100%
                                                )`
                                            }}
                                        ></div>
                                        <div className="absolute w-40 h-40 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-full flex flex-col items-center justify-center shadow-inner z-20">
                                            <TrendingUp className="text-blue-500 mb-1" size={20} />
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Revenue</span>
                                            <span className="text-2xl font-black text-gray-900 dark:text-white">₹{stats?.totalRevenue?.toLocaleString()}</span>
                                        </div>
                                    </div>

                                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                                        {stats?.stats?.map((month, i) => {
                                            const vibrantColors = [
                                                { bg: 'bg-blue-500', text: 'text-blue-500', light: 'bg-blue-50', dark: 'dark:bg-blue-500/10' },
                                                { bg: 'bg-rose-500', text: 'text-rose-500', light: 'bg-rose-50', dark: 'dark:bg-rose-500/10' },
                                                { bg: 'bg-amber-500', text: 'text-amber-500', light: 'bg-amber-50', dark: 'dark:bg-amber-500/10' },
                                                { bg: 'bg-emerald-500', text: 'text-emerald-500', light: 'bg-emerald-50', dark: 'dark:bg-emerald-500/10' },
                                                { bg: 'bg-violet-500', text: 'text-violet-500', light: 'bg-violet-50', dark: 'dark:bg-violet-500/10' },
                                            ];
                                            const color = vibrantColors[i % vibrantColors.length];
                                            const percentage = ((month.revenue / (stats.totalRevenue || 1)) * 100).toFixed(1);
                                            return (
                                                <div key={i} className={`flex flex-col p-5 ${color.light} ${color.dark} rounded-[2rem] border border-transparent hover:border-current transition-all duration-300 group`}>
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <div className={`w-3 h-3 rounded-full ${color.bg} shadow-lg shadow-current`}></div>
                                                        <span className={`text-xs font-black uppercase tracking-widest ${color.text}`}>{getMonthName(month._id)}</span>
                                                    </div>
                                                    <div className="flex justify-between items-end">
                                                        <p className="text-lg font-black text-gray-900 dark:text-white leading-none">₹{month.revenue?.toLocaleString()}</p>
                                                        <span className={`text-[10px] font-black ${color.text} opacity-60`}>{percentage}%</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Popular Destinations Tracker */}
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-700">
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-8">Popular Tours</h2>
                                <div className="space-y-8">
                                    {stats?.popularTours?.length > 0 ? stats.popularTours.map((tour, i) => (
                                        <div key={i} className="group cursor-default">
                                            <div className="flex justify-between items-end mb-3">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-black text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors">
                                                        {tour._id}
                                                    </span>
                                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                                                        {tour.count} Active Bookings
                                                    </span>
                                                </div>
                                                <span className="text-xs font-black text-gray-900 dark:text-white">
                                                    {((tour.count / (stats.totalBookings || 1)) * 100).toFixed(0)}%
                                                </span>
                                            </div>
                                            <div className="w-full h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(tour.count / stats.totalBookings) * 100}%` }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    className={`h-full rounded-full bg-gradient-to-r ${i === 0 ? 'from-blue-500 to-indigo-600' : 'from-gray-400 to-gray-500'}`}
                                                />
                                            </div>
                                        </div>
                                    )) : (
                                        <div className="py-20 text-center text-gray-400 italic">No tour stats available.</div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="operations"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="bg-white dark:bg-gray-800 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
                        >
                            <div className="p-10 border-b border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <h2 className="text-3xl font-black text-gray-900 dark:text-white">Recent Transactions</h2>
                                    <p className="text-gray-500 mt-1 text-sm font-medium">Review and manage your incoming bookings.</p>
                                </div>
                                <div className="flex gap-3">
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input 
                                            type="text"
                                            placeholder="Search by name, tour, or ID..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-12 pr-6 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 transition-all w-full md:w-80 shadow-inner"
                                        />
                                    </div>
                                    <button className="p-4 bg-gray-50 dark:bg-gray-900 text-gray-400 rounded-2xl hover:text-blue-500 transition-colors">
                                        <Filter size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-black border-b border-gray-50 dark:border-gray-700">
                                            <th className="px-10 py-6">Customer Details</th>
                                            <th className="px-10 py-6">Tour & Itinerary</th>
                                            <th className="px-10 py-6">Status</th>
                                            <th className="px-10 py-6">Revenue</th>
                                            <th className="px-10 py-6">Operations</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
                                        <AnimatePresence>
                                            {filteredBookings.length > 0 ? filteredBookings.map((booking, i) => (
                                                <motion.tr 
                                                    key={booking._id}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="hover:bg-blue-50/30 dark:hover:bg-blue-900/5 transition-colors group"
                                                >
                                                    <td className="px-10 py-6">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/40 dark:to-blue-800/20 text-blue-700 dark:text-blue-400 flex items-center justify-center font-black text-lg shadow-sm">
                                                                {booking.name?.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-black text-gray-900 dark:text-white leading-none">{booking.name}</p>
                                                                <p className="text-xs text-gray-400 mt-1">{booking.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-6">
                                                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">{booking.tourTitle}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                                                                <Users size={10} /> {booking.travelers} Guests
                                                            </span>
                                                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                                            <span className="text-[10px] font-bold text-gray-400">
                                                                #{booking._id?.slice(-6).toUpperCase()}
                                                            </span>
                                                        </div>
                                                        <div className="mt-2">
                                                            <WeatherBadge tourTitle={booking.tourTitle} />
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-6">
                                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase rounded-xl w-fit border border-emerald-100 dark:border-emerald-500/20">
                                                            <CheckCircle2 size={12} /> Confirmed
                                                        </div>
                                                    </td>
                                                    <td className="px-10 py-6">
                                                        <p className="text-sm font-black text-gray-900 dark:text-white">₹{booking.totalPrice?.toLocaleString()}</p>
                                                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">Paid Full</p>
                                                    </td>
                                                    <td className="px-10 py-6 text-right">
                                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-3 bg-white dark:bg-gray-700 text-gray-400 hover:text-blue-500 rounded-xl shadow-md border border-gray-100 dark:border-gray-600 transition-all hover:scale-110">
                                                                <Download size={16} />
                                                            </button>
                                                            <button className="p-3 bg-white dark:bg-gray-700 text-gray-400 hover:text-red-500 rounded-xl shadow-md border border-gray-100 dark:border-gray-600 transition-all hover:scale-110">
                                                                <MoreVertical size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </motion.tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan="5" className="px-10 py-20 text-center">
                                                        <div className="flex flex-col items-center">
                                                            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 mb-4">
                                                                <Search size={32} />
                                                            </div>
                                                            <p className="text-gray-500 font-bold">No bookings found matching your search.</p>
                                                            <p className="text-sm text-gray-400 mt-1">Try a different name, tour, or ID.</p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                            
                            {/* Pagination Placeholder */}
                            <div className="p-8 bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                    Showing {filteredBookings.length} of {bookings.length} Results
                                </span>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-bold text-gray-400 cursor-not-allowed">Previous</button>
                                    <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-bold text-gray-400 cursor-not-allowed">Next</button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
        </div>
    </div>
);
};

export default AdminDashboard;
