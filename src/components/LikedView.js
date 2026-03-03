
import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';
import CourseCard from './CourseCard';

const LikedView = ({ courses, likes, purchases, onLike, onBuy }) => {
  const likedCourses = useMemo(
    () => courses.filter((c) => likes.includes(c.id)),
    [courses, likes]
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">
        ❤️ Your Liked Courses
      </h2>
      {likedCourses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {likedCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isLiked={true}
              isPurchased={purchases.includes(course.id)}
              onLike={onLike}
              onBuy={onBuy}
            />
          ))}
        </div>
      ) : (
        <div className="text-center p-10 bg-white rounded-xl shadow-lg">
          <Heart size={48} className="mx-auto text-red-400 mb-4" />
          <p className="text-xl text-gray-600">
            You haven't liked any courses yet.
          </p>
          <button
            onClick={() => {
              /* Navigate to Home */
            }}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Explore Courses
          </button>
        </div>
      )}
    </div>
  );
};

export default LikedView;

