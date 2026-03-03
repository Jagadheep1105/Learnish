
import React from "react";
import { Home, ShoppingCart, Heart, Bell, LogOut, User } from "lucide-react";

const Navbar = ({ onViewChange, currentView, user, onLogout }) => {
  const NavItem = ({ view, icon: Icon, label }) => (
    <button
      onClick={() => onViewChange(view)}
      className={`flex items-center justify-center md:justify-start space-x-2 p-3 rounded-xl transition duration-200 ${
        currentView === view
          ? "bg-indigo-600 text-white shadow-lg"
          : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
      }`}
    >
      <Icon size={20} />
      <span className="hidden md:inline font-semibold">{label}</span>
    </button>
  );

  return (
    <nav className="bg-white shadow-xl sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-2xl font-black text-indigo-700 tracking-wider">
          LEARN
        </div>
        <div className="flex space-x-2 md:space-x-4">
          <NavItem view="home" icon={Home} label="Home" />
          <NavItem view="purchased" icon={ShoppingCart} label="Purchased" />
          <NavItem view="liked" icon={Heart} label="Liked" />
          <NavItem view="notifications" icon={Bell} label="Notifications" />
          {user && user.isAdmin && (
            <NavItem view="admin" icon={User} label="Admin" />
          )}
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-500 hidden sm:inline">
            :User {user ? user.userId.substring(0, 8) + "..." : "Guest"}
          </span>
          <button
            onClick={onLogout}
            className="flex items-center bg-red-500 text-white px-3 py-2 rounded-xl hover:bg-red-600 transition shadow-md"
            title="Logout"
          >
            <LogOut size={18} className="mr-1" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
