
import React, { useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import CourseSlider from "./CourseSlider";
import CourseCard from "./CourseCard";

const HomeView = ({ courses, likes, purchases, onLike, onBuy }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...new Set(courses.map((c) => c.category))],
    [courses]
  );

  const featuredCourses = useMemo(() => courses.slice(0, 5), [courses]); // First 5 for the slider

  const filteredCourses = useMemo(() => {
    let filtered = courses;

    if (filterCategory !== "All") {
      filtered = filtered.filter(
        (course) => course.category === filterCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.details.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [courses, filterCategory, searchTerm]);

  const handleBuy = (courseId) => {
    onBuy(courseId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Interactive Slider */}
      <CourseSlider featuredCourses={featuredCourses} onBuy={handleBuy} />

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-10 p-5 bg-gray-50 rounded-xl shadow-inner">
        <div className="relative flex-grow">
          <Search
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search courses by title or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>

        <div className="relative">
          <Filter
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="appearance-none w-full md:w-48 pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 bg-white cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isLiked={likes.includes(course.id)}
              isPurchased={purchases.includes(course.id)}
              onLike={onLike}
              onBuy={onBuy}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <p className="text-xl text-gray-500">
              No courses match your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeView;
