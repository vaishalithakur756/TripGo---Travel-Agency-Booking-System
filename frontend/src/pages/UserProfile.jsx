import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { User, Mail, Phone, MapPin, Camera, Save, Trash2 } from "lucide-react";
import { assets } from "../assets/assets";

const UserProfile = () => {
  const { user, setUser, token, backendUrl, logout } = useContext(AppContext);

  const [image, setImage] = useState(false);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    bio: "",
  });

  // Mock assets if not available in context
  const defaultUserIcon = assets?.user || "https://via.placeholder.com/150";

  useEffect(() => {
    if (user) {
      setUserData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        bio: user.bio || "",
      });
    }
  }, [user]);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();

      // formData.append("userId", user._id || user.id); // Handled by auth middleware

      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", userData.address);
      formData.append("bio", userData.bio);

      if (image) formData.append("photo", image);

      const { data } = await axios.put(
        backendUrl + "/api/user/profile",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Profile Updated");
        // Update user context and local storage
        const updatedUser = { ...user, ...data.user };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser)); // Persist update
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const deleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      try {
        const { data } = await axios.delete(backendUrl + "/api/user/delete", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (data.success) {
          toast.success(data.message);
          logout();
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-10 px-4 sm:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300">
        
        {/* Header / Banner */}
        <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-700 relative">
          <div className="absolute -bottom-16 left-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 overflow-hidden bg-gray-200 dark:bg-gray-700 shadow-lg">
                <img
                  className="w-full h-full object-cover"
                  src={
                    image
                      ? URL.createObjectURL(image)
                      : userData.photo
                      ? userData.photo
                      : defaultUserIcon
                  }
                  alt="Profile"
                />
              </div>
              <label htmlFor="image" className="absolute bottom-0 right-0 p-2.5 bg-blue-600 text-white rounded-full cursor-pointer hover:bg-blue-700 transition shadow-lg border-2 border-white dark:border-gray-800">
                <Camera size={18} />
                <input
                  onChange={(e) => setImage(e.target.files[0])}
                  type="file"
                  id="image"
                  hidden
                />
              </label>
            </div>
          </div>
        </div>

        <div className="pt-20 px-8 pb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{userData.name || "User Name"}</h1>
              <p className="text-gray-500 dark:text-gray-400 flex items-center mt-1 font-medium">
                <Mail size={16} className="mr-2" />
                {userData.email}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={updateUserProfileData}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition shadow-md hover:shadow-lg transform active:scale-95"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bio Section - Full Width */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Bio / About Me</label>
              <textarea
                className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none placeholder-gray-400 dark:placeholder-gray-500"
                rows="3"
                value={userData.bio}
                onChange={(e) => setUserData({ ...userData, bio: e.target.value })}
                placeholder="Tell us a little about yourself..."
              />
            </div>

            {/* Personal Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">Personal Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                  <input
                    type="text"
                    value={userData.phone}
                    onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
            </div>

            {/* Address & Contact */}
            <div className="space-y-6">
               <h3 className="text-xl font-semibold text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">Location</h3>

               <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400 dark:text-gray-500" size={18} />
                  <textarea
                    value={userData.address}
                    onChange={(e) => setUserData({ ...userData, address: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    rows="4"
                    placeholder="123 Travel Street, City, Country"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Danger Zone */}
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-red-600 dark:text-red-500 mb-4">Danger Zone</h3>
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-red-100">Delete Account</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
              </div>
              <button
                onClick={deleteAccount}
                className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-red-600 border border-red-200 dark:border-red-700 text-red-600 dark:text-white hover:bg-red-50 dark:hover:bg-red-700 rounded-xl font-medium transition shadow-sm hover:shadow-md whitespace-nowrap"
              >
                <Trash2 size={18} />
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
