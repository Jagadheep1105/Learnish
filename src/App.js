import React, { useState, useEffect, useCallback } from "react";
import NotificationToast from "./components/NotificationToast";
import Navbar from "./components/Navbar";
import LandingView from "./components/LandingView";
import HomeView from "./components/HomeView";
import LikedView from "./components/LikedView";
import PurchasedView from "./components/PurchasedView";
import AdminView from "./components/AdminView";
import { backend } from "./services/backend";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "123";

const App = () => {
  const [user, setUser] = useState(null); // { userId: string, isAdmin: boolean }
  const [currentView, setCurrentView] = useState("landing");
  const [notifications, setNotifications] = useState([]); // Array of { id, message, type }
  const [courses, setCourses] = useState([]);
  const [purchases, setPurchases] = useState([]); // Array of course IDs
  const [likes, setLikes] = useState([]); // Array of course IDs
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Simulate userId generation
  const generateUserId = () => {
    return (Math.random() * 1e9).toFixed(0);
  };

  // Load courses on mount
  useEffect(() => {
    backend.getCourses().then(setCourses).catch(console.error);
  }, []);

  // Load user data when user changes
  useEffect(() => {
    if (!user) {
      setLikes([]);
      setPurchases([]);
      setIsAuthReady(true);
      return;
    }
    setIsAuthReady(false);
    Promise.all([
      backend.getUserLikes(user.userId),
      backend.getUserPurchases(user.userId),
    ])
      .then(([likesData, purchasesData]) => {
        setLikes(likesData);
        setPurchases(purchasesData);
        setIsAuthReady(true);
      })
      .catch(() => setIsAuthReady(true));
  }, [user]);

  // --- HANDLERS ---

  const handleLogin = ({ username, isAdmin }) => {
    const currentUserId = generateUserId();
    setUser({ userId: currentUserId, isAdmin: isAdmin });
    setCurrentView("home");
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView("landing");
    setPurchases([]);
    setLikes([]);
  };

  const showNotification = (message, type = "success") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, 3000);
  };

  const handleLike = useCallback(
    async (courseId, shouldLike) => {
      if (!user?.userId)
        return showNotification("Please log in to like courses.", "error");

      try {
        if (shouldLike) {
          await backend.likeCourse(user.userId, courseId);
          setLikes((prev) => [...prev, courseId]);
          showNotification("Course added to your Liked list! ❤️");
        } else {
          await backend.unlikeCourse(user.userId, courseId);
          setLikes((prev) => prev.filter((id) => id !== courseId));
          showNotification("Course removed from your Liked list.");
        }
      } catch (e) {
        console.error("Error liking course:", e);
        showNotification("Could not update like status.", "error");
      }
    },
    [user]
  );

  const handleBuy = useCallback(
    async (courseId) => {
      if (!user?.userId)
        return showNotification("Please log in to buy courses.", "error");

      if (purchases.includes(courseId)) {
        return showNotification(
          "You have already purchased this course.",
          "error"
        );
      }

      const course = courses.find((c) => c.id === courseId);
      if (!course) return showNotification("Course not found.", "error");

      try {
        await backend.buyCourse(user.userId, courseId);
        setPurchases((prev) => [...prev, courseId]);
        showNotification(`'${course.title}' purchased successfully! 🎉`);
      } catch (e) {
        console.error("Error buying course:", e);
        showNotification("Purchase failed.", "error");
      }
    },
    [user, courses, purchases]
  );

  const handleCourseAdd = useCallback(async (courseData) => {
    try {
      const newCourse = await backend.addCourse(courseData);
      setCourses((prev) => [...prev, newCourse]);
      showNotification("Course added successfully!", "success");
    } catch (e) {
      console.error("Error adding course:", e);
      showNotification("Failed to add course.", "error");
    }
  }, []);

  const handleCourseEdit = useCallback(async (courseData) => {
    try {
      const updatedCourse = await backend.editCourse(courseData);
      setCourses((prev) =>
        prev.map((c) => (c.id === updatedCourse.id ? updatedCourse : c))
      );
      showNotification("Course updated successfully!", "success");
    } catch (e) {
      console.error("Error editing course:", e);
      showNotification("Failed to edit course.", "error");
    }
  }, []);

  const handleCourseDelete = useCallback(async (courseId) => {
    try {
      await backend.deleteCourse(courseId);
      setCourses((prev) => prev.filter((c) => c.id !== courseId));
      showNotification("Course deleted successfully!", "success");
    } catch (e) {
      console.error("Error deleting course:", e);
      showNotification("Failed to delete course.", "error");
    }
  }, []);

  // --- VIEW RENDERING ---

  const renderView = () => {
    if (!user && currentView !== "landing") {
      return (
        <LandingView
          onViewChange={setCurrentView}
          onLogin={handleLogin}
          backend={backend}
        />
      );
    }

    switch (currentView) {
      case "home":
        return (
          <HomeView
            courses={courses}
            likes={likes}
            purchases={purchases}
            onLike={handleLike}
            onBuy={handleBuy}
          />
        );
      case "purchased":
        return (
          <PurchasedView
            courses={courses}
            purchases={purchases}
            onBuy={handleBuy}
          />
        );
      case "liked":
        return (
          <LikedView
            courses={courses}
            likes={likes}
            purchases={purchases}
            onLike={handleLike}
            onBuy={handleBuy}
          />
        );
      case "notifications":
        return (
          <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              🔔 Notifications
            </h2>
            <div className="p-6 bg-yellow-50 rounded-xl border border-yellow-200">
              <p className="text-gray-700">
                This view would typically show alerts about course updates,
                sales, or system messages.
              </p>
            </div>
          </div>
        );
      case "admin":
        if (user?.isAdmin) {
          return (
            <AdminView
              courses={courses}
              onCourseAdd={handleCourseAdd}
              onCourseEdit={handleCourseEdit}
              onCourseDelete={handleCourseDelete}
            />
          );
        }
        return (
          <div className="container mx-auto px-4 py-8">
            <div className="text-center p-10 bg-red-100 rounded-xl shadow-lg">
              <p className="text-xl text-red-700">
                Access Denied: You must be an administrator to view this page.
              </p>
            </div>
          </div>
        );
      case "landing":
      default:
        return (
          <LandingView
            onViewChange={setCurrentView}
            onLogin={handleLogin}
            backend={backend}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      {/* Tailwind Font Setup */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
          .font-inter { font-family: 'Inter', sans-serif; }
          .animate-slide-in-up {
            animation: slideInUp 0.3s ease-out;
          }
          @keyframes slideInUp {
            from {
              transform: translateY(100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}
      </style>

      {currentView !== "landing" && user && (
        <Navbar
          onViewChange={setCurrentView}
          currentView={currentView}
          user={user}
          onLogout={handleLogout}
        />
      )}

      <main className={currentView !== "landing" ? "pt-4 pb-20" : ""}>
        {isAuthReady ? (
          renderView()
        ) : (
          <div className="flex justify-center items-center h-screen text-xl text-indigo-600">
            Loading Application...
          </div>
        )}
      </main>

      {/* Notification Stack */}
      {notifications.map((n) => (
        <NotificationToast
          key={n.id}
          message={n.message}
          type={n.type}
          onClose={() =>
            setNotifications((prev) => prev.filter((item) => item.id !== n.id))
          }
        />
      ))}
    </div>
  );
};

export default App;
