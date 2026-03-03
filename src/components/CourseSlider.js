
import React, { useState, useEffect } from "react";

const CourseSlider = ({ featuredCourses, onBuy }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredCourses.length);
    }, 3000); // Slide every 3 seconds

    return () => clearInterval(timer);
  }, [featuredCourses.length]);

  if (!featuredCourses || featuredCourses.length === 0) return null;

  return (
    <div className="relative w-full h-80 overflow-hidden rounded-2xl shadow-xl mb-12">
      <div
        className="flex h-full transition-transform duration-500"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {featuredCourses.map((course) => (
          <div
            key={course.id}
            className="w-full flex-shrink-0 bg-cover bg-center flex items-center p-8 md:p-16 text-white"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.2)), url(${course.imageUrl})`,
            }}
          >
            <div className="max-w-xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
                {course.category}
              </span>
              <h2 className="text-4xl font-extrabold mt-1 mb-3">
                {course.title}
              </h2>
              <p className="text-lg mb-6">{course.details}</p>
              <button
                onClick={() => onBuy(course.id)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition duration-300 transform hover:scale-[1.02]"
              >
                Buy The Course
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredCourses.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex
                ? "bg-white"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default CourseSlider;
