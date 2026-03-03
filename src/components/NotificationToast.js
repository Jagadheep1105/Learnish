
import React, { useEffect } from "react";

const NotificationToast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 p-4 rounded-xl shadow-2xl text-white ${bgColor} transition-transform duration-300 transform animate-slide-in-up`}
    >
      <div className="flex items-center">
        {type === "success" ? "🎉" : "⚠️"}
        <span className="ml-3 font-semibold">{message}</span>
      </div>
    </div>
  );
};

export default NotificationToast;
