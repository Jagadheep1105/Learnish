import React, { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { MOCK_FEEDBACK } from "../data/mockFeedback";

const LandingView = ({ onViewChange, onLogin, backend }) => {
  const [feedback, setFeedback] = useState(MOCK_FEEDBACK);
  const [loginForm, setLoginForm] = useState({
    type: "login",
    username: "",
    password: "",
  });
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    // Load feedback from backend
    backend
      .getFeedback()
      .then(setFeedback)
      .catch(() => setFeedback(MOCK_FEEDBACK));
  }, [backend]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError("");

    // Simulate Admin Login
    const isAdmin =
      loginForm.username === "admin" && loginForm.password === "123";

    onLogin({
      username: loginForm.username,
      isAdmin: isAdmin,
    });
  };

  const FeedbackCard = ({ name, course, comment, avatar }) => (
    <div className="bg-white p-6 rounded-xl shadow-xl border-t-4 border-indigo-500 transform hover:scale-[1.02] transition duration-300">
      <div className="flex items-center mb-3">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full mr-4 object-cover"
        />
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-sm text-indigo-600 font-medium">{course}</p>
        </div>
      </div>
      <p className="text-gray-600 italic">"{comment}"</p>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="h-screen bg-cover bg-center flex items-center justify-center p-8"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),  url("/3098169.jpg")`,
        }}
      >
        <div className="text-center text-white">
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            LEARN
          </h1>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto">
            Acquire the skills for tomorrow, starting today. Flexible,
            high-quality courses for every career path.
          </p>
          <button
            onClick={() => onViewChange("login")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-10 rounded-full text-lg shadow-2xl transition duration-300 transform hover:scale-105"
          >
            Explore Courses
          </button>
        </div>
      </div>
      {/* Feedback Section
      <div className="container mx-auto py-20 px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-12">
          Success Stories
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {feedback.map((f) => (
            <FeedbackCard key={f.id} {...f} />
          ))}
        </div>
      </div> */}

      {/* Feedback Section */}
      <div className="container mx-auto py-20 px-4">
        <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-12">
          Success Stories
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {feedback.map((f) => (
            <div
              key={f.id}
              className="bg-white shadow-lg rounded-2xl p-6 text-center"
            >
              <img
                src={f.avatar}
                alt={f.name}
                className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
              />
              <FeedbackCard {...f} />
            </div>
          ))}
        </div>
      </div>

      {/* Login/Register Section */}
      <div className="login">
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-16 px-4">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-2xl">
            <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-6">
              {loginForm.type === "login"
                ? "Login to Your Account"
                : "Register for Full Access"}
            </h2>
            <p className="text-center text-red-500 mb-4">{authError}</p>
            <form onSubmit={handleAuthSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter your username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  required
                  className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter password "
                />
              </div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
              >
                {loginForm.type === "login" ? "Sign In" : "Sign Up"}
              </button>
            </form>
            <div className="mt-6 text-center">
              <button
                onClick={() =>
                  setLoginForm({
                    ...loginForm,
                    type: loginForm.type === "login" ? "register" : "login",
                  })
                }
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition"
              >
                {loginForm.type === "login"
                  ? "Don't have an account? Register"
                  : "Already have an account? Login"}
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Details Section */}
      <div className="bg-gray-800 text-white py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-400">
              Contact Us
            </h3>
            <p className="mb-2">123 Learning Lane, Knowledge City, 90210</p>
            <p className="mb-2">Email: support@learn.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-400">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-indigo-300 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-300 transition">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-300 transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4 text-indigo-400">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="text-center mt-10 border-t border-gray-700 pt-8">
          <p>&copy; {new Date().getFullYear()} LEARN. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingView;
