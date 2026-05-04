import { useState, useEffect, useContext } from "react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const useBooking = (tour, initialBookAt) => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  const { title = "", price = 0 } = tour || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    travelers: 1,
    members: [{ name: "", age: "", gender: "", idProof: "" }],
    specialRequests: "",
    bookAt: initialBookAt || "",
  });

  const [totalPrice, setTotalPrice] = useState(price);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        // Initialize first member with user's name if available
        members: prev.members.map((m, i) => 
          i === 0 ? { ...m, name: user.name || "" } : m
        )
      }));
    }
  }, [user]);

  useEffect(() => {
    const numTravelers = parseInt(formData.travelers || 1, 10);
    const newTotal = price * numTravelers;
    setTotalPrice(newTotal);

    // Sync members array with travelers count
    setFormData((prev) => {
      const currentMembers = [...prev.members];
      if (currentMembers.length < numTravelers) {
        // Add more members
        for (let i = currentMembers.length; i < numTravelers; i++) {
          currentMembers.push({ name: "", age: "", gender: "", idProof: "" });
        }
      } else if (currentMembers.length > numTravelers) {
        // Remove members
        currentMembers.splice(numTravelers);
      }
      return { ...prev, members: currentMembers };
    });
  }, [formData.travelers, price]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMemberChange = (index, e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updatedMembers = [...prev.members];
      updatedMembers[index] = {
        ...updatedMembers[index],
        [name]: value,
      };
      return { ...prev, members: updatedMembers };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { name, email, phone, location, bookAt, members } = formData;

    if (!name || !email || !phone || !location || !bookAt) {
      toast.error("Please fill out all required fields.");
      setIsSubmitting(false);
      return;
    }

    // Basic validation for members
    const incompleteMember = members.find(m => !m.name || !m.age || !m.gender || !m.idProof);
    if (incompleteMember) {
      toast.error("Please fill out all traveler details.");
      setIsSubmitting(false);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            tourId: tour.id,
            tourTitle: tour.title,
            totalPrice,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create booking");
      }

      const data = await response.json();
      toast.success("Booking successful!");
      navigate("/invoice", { state: { booking: data.booking } });
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Error: " + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    totalPrice,
    isSubmitting,
    title,
    handleChange,
    handleMemberChange,
    handleSubmit,
    setFormData,
  };
};

export default useBooking;
