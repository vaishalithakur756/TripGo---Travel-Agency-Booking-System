import React, { useState, useContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const LoginPage = () => {
  const { backendUrl, setToken, setUser } = useContext(AppContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [isOtpSent, setIsOtpSent] = useState(false);

  const navigate = useNavigate(); // Initialize navigate

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      // Validation
      if (!email || !password || (isLogin ? false : !name)) {
        toast.error("All fields are required!");
        return;
      }

      let response;

      // Determine whether it's login or register
      if (isLogin) {
        // Update login route to match backend API
        response = await axios.post(`${backendUrl}/api/user/login`, {
          email,
          password,
        });
      } else {
        response = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          email,
          password,
          phone,
        });
      }

      // Check if response is successful
      if (response.data.success) {
        if (!isLogin) {
          setIsOtpSent(true);
          toast.success(response.data.message);
          return;
        }

        const { token, user } = response.data;
        setToken(token);
        setUser(user);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        // Show success toast message
        toast.success(
          isLogin ? "Logged in successfully!" : "Registered successfully!"
        );

        // Redirect to home page after successful login or registration
        navigate("/"); // Assuming /home is your home page route
      } else {
        toast.error(response.data.message || "Something went wrong!");
      }
    } catch (error) {
      console.error(error); // Log error to the console
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const onVerifyOtpHandler = async (e) => {
    e.preventDefault();
    try {
      if (!otp) {
        toast.error("Please enter OTP");
        return;
      }

      const response = await axios.post(`${backendUrl}/api/user/verify-otp`, {
        email,
        otp,
      });

      if (response.data.success) {
        const { token, user } = response.data;
        setToken(token);
        setUser(user);

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        toast.success("Email verified and registered successfully!");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const resendOtpHandler = async () => {
    try {
      const response = await axios.post(`${backendUrl}/api/user/resend-otp`, {
        email,
      });
      if (response.data.success) {
        toast.success("OTP resent successfully!");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight max-w-[300px] sm:text-7xl sm:max-w-[590px] mx-auto mt-[-70px] text-center mb-10 text-gray-800 dark:text-gray-100">
        Welcome to{" "}
        <span className="text-blue-500 relative inline-block">TripGo</span>
      </h1>
      <div className="bg-white/50 dark:bg-gray-800/50 p-8 rounded-lg shadow-lg max-w-md w-full backdrop-blur-sm border border-white/20 dark:border-gray-700">
        <h2 className="text-3xl font-semibold text-center text-black dark:text-white">
          {isOtpSent ? "Verify OTP" : isLogin ? "Login" : "Register"}
        </h2>

        {isOtpSent ? (
          <form onSubmit={onVerifyOtpHandler} className="space-y-4 mt-6">
            <p className="text-center text-gray-600 dark:text-gray-400">
              Enter the OTP sent to your email
            </p>
            <div>
              <label htmlFor="otp" className="block text-md font-medium text-gray-700 dark:text-gray-300">
                OTP
              </label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-center tracking-widest text-xl"
                placeholder="000000"
                maxLength="6"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 mt-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              Verify & Register
            </button>
            <div className="text-center mt-2">
              <button
                type="button"
                onClick={resendOtpHandler}
                className="text-blue-500 hover:underline"
              >
                Resend OTP
              </button>
            </div>
            <div className="text-center mt-4">
              <span
                className="text-gray-500 cursor-pointer hover:underline"
                onClick={() => setIsOtpSent(false)}
              >
                Back to Registration
              </span>
            </div>
          </form>
        ) : (
          <>
            <form onSubmit={onSubmitHandler} className="space-y-4 mt-6">
              {!isLogin && (
                <>
                  <div>
                    <label htmlFor="name" className="block text-md font-medium text-gray-700 dark:text-gray-300">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-md font-medium text-gray-700 dark:text-gray-300">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </>
              )}

              <div>
                <label htmlFor="email" className="block text-md font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-md font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
                  placeholder="Enter your password"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 mt-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                {isLogin ? "Login" : "Register"}
              </button>
            </form>
            <div className="mt-4 text-center text-gray-600 dark:text-gray-400">
              <p>
                {isLogin ? (
                  <>
                    Don't have an account?{" "}
                    <span
                      className="text-blue-500 cursor-pointer hover:underline"
                      onClick={() => setIsLogin(false)}
                    >
                      Register here
                    </span>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <span
                      className="text-blue-500 cursor-pointer hover:underline"
                      onClick={() => setIsLogin(true)}
                    >
                      Login here
                    </span>
                  </>
                )}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
