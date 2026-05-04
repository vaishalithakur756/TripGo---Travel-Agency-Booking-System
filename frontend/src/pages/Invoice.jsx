import React from "react";
import { useLocation } from "react-router-dom";
import {
  PDFDownloadLink,
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";
import Recommendations from "../components/Recommendations";

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", backgroundColor: "#fff" },
  header: { marginBottom: 20, borderBottomWidth: 2, borderBottomColor: "#3b82f6", paddingBottom: 10 },
  title: { fontSize: 28, color: "#1e3a8a", fontWeight: "bold" },
  section: { marginTop: 20, marginBottom: 10 },
  sectionTitle: { fontSize: 18, color: "#1e3a8a", borderBottomWidth: 1, borderBottomColor: "#e5e7eb", paddingBottom: 5, marginBottom: 10, fontWeight: "bold" },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  gridItem: { width: "50%", marginBottom: 8 },
  label: { fontSize: 10, color: "#6b7280", textTransform: "uppercase" },
  value: { fontSize: 12, color: "#111827", fontWeight: "medium" },
  table: { marginTop: 10, borderWidth: 1, borderColor: "#e5e7eb" },
  tableHeader: { flexDirection: "row", backgroundColor: "#f3f4f6", padding: 8, borderBottomWidth: 1, borderBottomColor: "#e5e7eb" },
  tableRow: { flexDirection: "row", padding: 8, borderBottomWidth: 1, borderBottomColor: "#f3f4f6" },
  col: { flex: 1, fontSize: 10 },
  colHeader: { flex: 1, fontSize: 10, fontWeight: "bold", color: "#374151" },
  footer: { marginTop: 40, textAlign: "center", fontSize: 10, color: "#9ca3af", borderTopWidth: 1, borderTopColor: "#e5e7eb", paddingTop: 20 },
});

export const InvoicePDF = ({ booking }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>TripGo - Booking Receipt</Text>
        <Text style={{ fontSize: 10, color: "#6b7280" }}>Booking ID: {booking._id}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Customer Information</Text>
        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{booking.name}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Email Address</Text>
            <Text style={styles.value}>{booking.email}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{booking.phone}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Booking Date</Text>
            <Text style={styles.value}>
              {new Date(booking.bookAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tour & Package Details</Text>
        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Tour Package</Text>
            <Text style={styles.value}>{booking.tourTitle}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Total Amount Paid</Text>
            <Text style={styles.value}>₹{booking.totalPrice.toLocaleString()}</Text>
          </View>
          <View style={styles.gridItem}>
            <Text style={styles.label}>Number of Travelers</Text>
            <Text style={styles.value}>{booking.travelers}</Text>
          </View>
          <View style={[styles.gridItem, { width: "100%", marginTop: 5 }]}>
            <Text style={styles.label}>Travelers Included</Text>
            <Text style={[styles.value, { fontSize: 10, color: "#4b5563" }]}>
              {booking.members.map(m => m.name).join(", ")}
            </Text>
          </View>
        </View>
      </View>

      {booking.members && booking.members.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Traveler Details</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.colHeader}>S.No</Text>
              <Text style={[styles.colHeader, { flex: 3 }]}>Name</Text>
              <Text style={styles.colHeader}>Age</Text>
              <Text style={styles.colHeader}>Gender</Text>
              <Text style={[styles.colHeader, { flex: 2 }]}>ID Proof</Text>
            </View>
            {booking.members.map((member, index) => (
              <View key={index} style={styles.tableRow}>
                <Text style={styles.col}>{index + 1}</Text>
                <Text style={[styles.col, { flex: 3 }]}>{member.name}</Text>
                <Text style={styles.col}>{member.age}</Text>
                <Text style={styles.col}>{member.gender}</Text>
                <Text style={[styles.col, { flex: 2 }]}>{member.idProof}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <View style={styles.footer}>
        <Text>Thank you for choosing TripGo! Wishing you a wonderful journey.</Text>
        <Text style={{ marginTop: 5 }}>For support, contact us at: support@tripgo.com</Text>
      </View>

      {/* QR Code */}
      <View style={{ position: 'absolute', bottom: 30, right: 30, textAlign: 'center', alignItems: 'center' }}>
        <Image 
          src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://tripgo.com/verify/${booking._id}`}
          style={{ width: 60, height: 60 }}
        />
        <Text style={{ fontSize: 7, marginTop: 4, color: '#9ca3af' }}>Verification ID: {booking._id?.slice(-8)}</Text>
      </View>
    </Page>
  </Document>
);

const Invoice = () => {
  const location = useLocation();
  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="max-w-4xl mx-auto p-12 bg-white rounded-3xl shadow-2xl text-center mt-24">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Booking Data Not Found</h2>
        <p className="text-gray-600 mb-8">
          We couldn't retrieve your booking details. Please check your "My Bookings" section.
        </p>
        <button className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-all">
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8 md:p-12 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-[2.5rem] shadow-2xl mt-32 mb-20 border border-white/20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            Booking <span className="text-blue-600">Confirmed!</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400">Order ID: #{booking._id?.slice(-8).toUpperCase()}</p>
        </div>
        <div className="flex flex-col items-center p-4 bg-white rounded-3xl shadow-xl border-2 border-blue-500/20">
          <div className="p-2 bg-white rounded-xl">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://tripgo.com/verify/${booking._id}`} 
              alt="Booking QR"
              className="w-28 h-28"
            />
          </div>
          <span className="text-[11px] font-black text-blue-600 mt-3 tracking-[0.2em] uppercase text-center leading-tight">
            BOOKING VERIFIED<br />
            <span className="text-gray-400 font-bold tracking-normal">#{booking._id?.slice(-6).toUpperCase()}</span>
          </span>
        </div>
        {booking && (
          <PDFDownloadLink
            document={<InvoicePDF booking={booking} />}
            fileName={`TripGo_Booking_${booking._id?.slice(-6)}.pdf`}
          >
            {({ loading }) => (
              <button 
                disabled={loading}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold rounded-2xl hover:from-blue-700 hover:to-indigo-800 transition-all shadow-xl hover:shadow-blue-500/20 active:scale-95 flex items-center gap-2"
              >
                {loading ? "Preparing PDF..." : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Receipt
                  </>
                )}
              </button>
            )}
          </PDFDownloadLink>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
            <h3 className="text-xl font-bold mb-4 text-blue-900 dark:text-blue-200 flex items-center gap-2">
              <span className="text-2xl">👤</span> Customer Details
            </h3>
            <div className="space-y-3">
              <p className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Name:</span> <span className="font-semibold text-gray-800 dark:text-gray-100">{booking.name}</span></p>
              <p className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Email:</span> <span className="font-semibold text-gray-800 dark:text-gray-100">{booking.email}</span></p>
              <p className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Phone:</span> <span className="font-semibold text-gray-800 dark:text-gray-100">{booking.phone}</span></p>
              <p className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Date:</span> <span className="font-semibold text-gray-800 dark:text-gray-100">{new Date(booking.bookAt).toDateString()}</span></p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-2xl border border-purple-100 dark:border-purple-800">
            <h3 className="text-xl font-bold mb-4 text-purple-900 dark:text-purple-200 flex items-center gap-2">
              <span className="text-2xl">🌍</span> Package Details
            </h3>
            <div className="space-y-3">
              <p className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Tour:</span> <span className="font-semibold text-gray-800 dark:text-gray-100">{booking.tourTitle}</span></p>
              <div className="flex flex-col py-1">
                <p className="flex justify-between items-center">
                  <span className="text-gray-500 dark:text-gray-400">Travelers:</span> 
                  <span className="font-semibold text-gray-800 dark:text-gray-100">{booking.travelers} Persons</span>
                </p>
                {booking.members && booking.members.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {booking.members.map((m, i) => (
                      <div key={i} className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-purple-100 dark:border-purple-800 shadow-sm">
                        <p className="font-bold text-gray-800 dark:text-gray-100 text-sm">{i + 1}. {m.name}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-[11px] text-gray-500 dark:text-gray-400 font-medium">
                          <span className="flex items-center gap-1">🎂 {m.age} Years</span>
                          <span className="flex items-center gap-1 capitalize">🚻 {m.gender}</span>
                          <span className="flex items-center gap-1">🆔 {m.idProof}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="pt-3 mt-3 border-t border-purple-200 dark:border-purple-800">
                <p className="flex justify-between items-center">
                  <span className="text-gray-500 dark:text-gray-400 font-bold">Total Paid:</span> 
                  <span className="text-2xl font-black text-purple-600 dark:text-purple-400">₹{booking.totalPrice.toLocaleString()}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {booking.members && booking.members.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center gap-2">
            <span className="text-2xl">📋</span> Traveler Manifesto
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-4 font-bold text-gray-600 dark:text-gray-300">Name</th>
                  <th className="px-6 py-4 font-bold text-gray-600 dark:text-gray-300">Age</th>
                  <th className="px-6 py-4 font-bold text-gray-600 dark:text-gray-300">Gender</th>
                  <th className="px-6 py-4 font-bold text-gray-600 dark:text-gray-300">ID Proof</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {booking.members.map((member, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200">{member.name}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{member.age}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 capitalize">{member.gender}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400 font-mono text-sm">{member.idProof}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Post-Booking Trip Guide */}
      <div className="mt-20 border-t border-gray-100 dark:border-gray-700 pt-16">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Adventure Awaits!
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xl mx-auto">
            While we prepare everything for your journey, check out these curated experiences in your destination.
          </p>
        </div>
        <Recommendations city={booking.tourTitle.replace("Trip to ", "").replace("Tour", "").trim()} />
      </div>
    </div>
  );
};

export default Invoice;
