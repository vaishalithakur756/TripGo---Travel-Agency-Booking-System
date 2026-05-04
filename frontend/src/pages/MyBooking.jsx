import React, { useState } from "react";
import {
  Calendar,
  Users,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  MapPin,
  Phone,
  Mail,
  Download,
  Eye,
  Filter,
  Search,
  User,
} from "lucide-react";
import useMyBookings from "../hooks/useMyBooking";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { InvoicePDF } from "./Invoice";

const MyBooking = () => {
  const { bookings, loading, error, setBookings } = useMyBookings();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/bookings/${bookingId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setBookings((prev) =>
          prev.map((b) =>
            b._id === bookingId ? { ...b, status: "cancelled" } : b
          )
        );
        if (selectedBooking?._id === bookingId) {
          setSelectedBooking((prev) => ({ ...prev, status: "cancelled" }));
        }
        alert("Booking cancelled successfully");
      } else {
        alert("Failed to cancel booking");
      }
    } catch (error) {
      console.error("Error cancelling booking:", error);
      alert("Error cancelling booking");
    }
  };

  const getStatusInfo = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return {
          icon: CheckCircle,
          color: "text-green-600",
          bgColor: "bg-green-100",
          label: "Confirmed",
        };
      case "pending":
        return {
          icon: Clock,
          color: "text-yellow-600",
          bgColor: "bg-yellow-100",
          label: "Pending",
        };
      case "cancelled":
        return {
          icon: XCircle,
          color: "text-red-600",
          bgColor: "bg-red-100",
          label: "Cancelled",
        };
      default:
        return {
          icon: Clock,
          color: "text-gray-600",
          bgColor: "bg-gray-100",
          label: "Unknown",
        };
    }
  };

  // Filter bookings
  const filteredBookings =
    bookings?.filter((booking) => {
      const matchesSearch =
        booking.tourTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.name?.toLowerCase().includes(searchTerm.toLowerCase());
      
      // If searching, ignore status filter (or effectively search all)
      // Otherwise, filter by status
      const matchesStatus =
        searchTerm !== "" || 
        statusFilter === "all" ||
        booking.status?.toLowerCase() === statusFilter;

      return matchesSearch && matchesStatus;
    }) || [];

  const LoadingState = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-300 rounded w-1/4"></div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const EmptyState = () => (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">📅</div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">
        No bookings found
      </h3>
      <p className="text-gray-600 mb-6">
        {searchTerm || statusFilter !== "all"
          ? "Try adjusting your search or filters"
          : "You haven't made any bookings yet. Start exploring our tours!"}
      </p>
      {(searchTerm || statusFilter !== "all") && (
        <button
          onClick={() => {
            setSearchTerm("");
            setStatusFilter("all");
          }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
        >
          Clear Filters
        </button>
      )}
    </div>
  );

  const ErrorState = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl p-8">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Oops! Something went wrong
            </h3>
            <p className="text-red-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) return <LoadingState />;
  if (error) return <ErrorState />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
              Your Travel History
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Bookings
            </span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Track and manage all your travel bookings in one place
          </p>
        </div>

        {/* Search and Filter Section */}
        {bookings && bookings.length > 0 && (
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700 shadow-lg p-6 mb-8">
            <div className="flex flex-col gap-6">
              {/* Search */}
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search bookings by tour name or customer..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    if (e.target.value) setStatusFilter("all");
                  }}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all duration-300 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>

              {/* Status Tabs */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Bookings" },
                  { id: "confirmed", label: "Confirmed" },
                  { id: "pending", label: "Pending" },
                  { id: "cancelled", label: "Cancelled" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setStatusFilter(tab.id)}
                    className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                      statusFilter === tab.id
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md transform scale-105"
                        : "bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Results Count */}
              <div className="pt-2 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                <p>
                  Showing{" "}
                  <span className="font-semibold text-gray-800 dark:text-gray-100">
                    {filteredBookings.length}
                  </span>{" "}
                  bookings
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Content */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700 shadow-xl overflow-hidden">
          {!bookings || bookings.length === 0 ? (
            <EmptyState />
          ) : filteredBookings.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredBookings.map((booking, index) => {
                const statusInfo = getStatusInfo(booking.status);
                const StatusIcon = statusInfo.icon;

                return (
                  <div
                    key={booking._id}
                    className="p-6 hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                      {/* Left Section - Tour Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">
                              {booking.tourTitle}
                            </h3>
                            <div className="flex items-center space-x-1 text-gray-500 text-sm">
                              <span>Booking ID:</span>
                              <span className="font-mono font-semibold text-blue-600">
                                #{booking._id.slice(-8).toUpperCase()}
                              </span>
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div
                            className={`flex items-center space-x-2 px-3 py-1 rounded-full ${statusInfo.bgColor}`}
                          >
                            <StatusIcon
                              size={16}
                              className={statusInfo.color}
                            />
                            <span
                              className={`text-sm font-semibold ${statusInfo.color}`}
                            >
                              {statusInfo.label}
                            </span>
                          </div>
                        </div>

                        {/* Customer & Booking Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center space-x-2">
                            <User size={16} className="text-gray-400" />
                            <div>
                              <div className="text-gray-500 dark:text-gray-400">Customer</div>
                              <div className="font-semibold text-gray-800 dark:text-gray-200">
                                {booking.name}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Users size={16} className="text-gray-400" />
                            <div>
                              <div className="text-gray-500 dark:text-gray-400">Travelers</div>
                              <div className="font-semibold text-gray-800 dark:text-gray-200">
                                {booking.travelers} people
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <CreditCard size={16} className="text-gray-400" />
                            <div>
                              <div className="text-gray-500 dark:text-gray-400">Total Price</div>
                              <div className="font-bold text-green-600">
                                ₹{booking.totalPrice?.toLocaleString()}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Calendar size={16} className="text-gray-400" />
                            <div>
                              <div className="text-gray-500 dark:text-gray-400">Booked On</div>
                              <div className="font-semibold text-gray-800 dark:text-gray-200">
                                {new Date(booking.createdAt).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Contact Information */}
                        <div className="mt-4 flex flex-wrap items-center space-x-6 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Mail size={14} />
                            <span>{booking.email}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone size={14} />
                            <span>{booking.phone}</span>
                          </div>
                        </div>

                        {/* Special Requests */}
                        {booking.specialRequests && (
                          <div className="mt-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                            <div className="text-sm">
                              <span className="font-semibold text-blue-800">
                                Special Requests:{" "}
                              </span>
                              <span className="text-blue-700">
                                {booking.specialRequests}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Right Section - Actions */}
                      <div className="flex flex-col space-y-2 lg:ml-6">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                        >
                          <Eye size={16} />
                          <span>View Details</span>
                        </button>

                        <PDFDownloadLink
                          document={<InvoicePDF booking={booking} />}
                          fileName={`invoice_${booking._id}.pdf`}
                          className="bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 border-2 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          {({ loading }) => (
                            <>
                              <Download size={16} />
                              <span>{loading ? "Loading..." : "Download"}</span>
                            </>
                          )}
                        </PDFDownloadLink>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Summary Card */}
        {bookings && bookings.length > 0 && (
          <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold">{bookings.length}</div>
                <div className="text-blue-100">Total Bookings</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {bookings.filter((b) => b.status === "confirmed").length}
                </div>
                <div className="text-blue-100">Confirmed</div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  ₹
                  {bookings
                    .reduce((sum, b) => sum + (b.totalPrice || 0), 0)
                    .toLocaleString()}
                </div>
                <div className="text-blue-100">Total Spent</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">
                Booking Details
              </h2>
              <button
                onClick={() => setSelectedBooking(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XCircle size={24} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Tour Info */}
              <div className="flex items-start space-x-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {selectedBooking.tourTitle}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                      #{selectedBooking._id.slice(-8).toUpperCase()}
                    </span>
                    <span>•</span>
                    <span>
                      Booked on{" "}
                      {new Date(selectedBooking.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1 ${
                    getStatusInfo(selectedBooking.status).bgColor
                  } ${getStatusInfo(selectedBooking.status).color}`}
                >
                  <span>{getStatusInfo(selectedBooking.status).label}</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700 border-b pb-2">
                    Trip Info
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <Calendar size={18} className="mr-3 text-blue-500" />
                      <div>
                        <div className="text-xs text-gray-400">Date</div>
                        <div className="font-medium">
                          {new Date(selectedBooking.bookAt).toLocaleDateString(
                            "en-US",
                            {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users size={18} className="mr-3 text-blue-500" />
                      <div>
                        <div className="text-xs text-gray-400">Travelers</div>
                        <div className="font-medium">
                          {selectedBooking.travelers} people
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin size={18} className="mr-3 text-blue-500" />
                      <div>
                        <div className="text-xs text-gray-400">Location</div>
                        <div className="font-medium">
                          {selectedBooking.location || "Not specified"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-700 border-b pb-2">
                    Contact Info
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <User size={18} className="mr-3 text-purple-500" />
                      <div>
                        <div className="text-xs text-gray-400">Name</div>
                        <div className="font-medium">{selectedBooking.name}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Mail size={18} className="mr-3 text-purple-500" />
                      <div>
                        <div className="text-xs text-gray-400">Email</div>
                        <div className="font-medium">{selectedBooking.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone size={18} className="mr-3 text-purple-500" />
                      <div>
                        <div className="text-xs text-gray-400">Phone</div>
                        <div className="font-medium">{selectedBooking.phone}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">
                  Special Requests
                </h4>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-gray-600 italic">
                  {selectedBooking.specialRequests || "No special requests"}
                </div>
              </div>

              {/* Price */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl flex justify-between items-center border border-blue-100">
                <span className="font-semibold text-gray-700">Total Paid</span>
                <span className="text-2xl font-bold text-blue-600">
                  ₹{selectedBooking.totalPrice?.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="p-6 border-t border-gray-100 flex justify-end space-x-3 bg-gray-50 rounded-b-2xl">
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
              >
                Close
              </button>
              {selectedBooking.status !== "cancelled" && (
                <button
                  onClick={() => handleCancelBooking(selectedBooking._id)}
                  className="px-4 py-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-lg font-medium transition-colors"
                >
                  Cancel Booking
                </button>
              )}
              <PDFDownloadLink
                document={<InvoicePDF booking={selectedBooking} />}
                fileName={`invoice_${selectedBooking._id}.pdf`}
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium transition-colors flex items-center space-x-2"
              >
                <Download size={16} />
                <span>Download Receipt</span>
              </PDFDownloadLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBooking;
