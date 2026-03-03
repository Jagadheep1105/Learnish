
import React, { useMemo } from "react";
import { ShoppingCart } from "lucide-react";
import CourseCard from "./CourseCard";

const PurchasedView = ({ courses, purchases, onBuy }) => {
  const purchasedCourses = useMemo(
    () => courses.filter((c) => purchases.includes(c.id)),
    [courses, purchases]
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        🛒 Your Purchased Courses
      </h2>
      {purchasedCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {purchasedCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isLiked={false} // Like irrelevant here
              isPurchased={true}
              onLike={() => {}} // Disabled
              onBuy={onBuy}
            />
          ))}
        </div>
      ) : (
        <div className="text-center p-10 bg-white rounded-xl shadow-lg">
          <ShoppingCart size={48} className="mx-auto text-indigo-400 mb-4" />
          <p className="text-xl text-gray-600">
            You haven't purchased any courses yet.
          </p>
          <button
            onClick={() => {
              /* Navigate to Home */
            }}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Start Learning
          </button>
        </div>
      )}
    </div>
  );
};

export default PurchasedView;
