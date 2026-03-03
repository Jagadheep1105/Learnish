
import React, { useState } from "react";
import { Plus } from "lucide-react";
import CourseCard from "./CourseCard";

const AdminView = ({ courses, onCourseAdd, onCourseEdit, onCourseDelete }) => {
  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "",
    price: 0.0,
    details: "",
    imageUrl: "https://placehold.co/400x250/333333/ffffff?text=New+Course",
  });

  const handleAdd = () => {
    if (newCourse.title && newCourse.category && newCourse.price) {
      onCourseAdd(newCourse);
      setNewCourse({
        title: "",
        category: "",
        price: 0.0,
        details: "",
        imageUrl: "https://placehold.co/400x250/333333/ffffff?text=New+Course",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-red-600 mb-8">
        Admin Dashboard - Course Management
      </h2>

      {/* Add New Course Form */}
      <div className="mb-10 p-6 bg-red-50 border border-red-200 rounded-xl shadow-lg">
        <h3 className="text-2xl font-semibold text-red-700 mb-4">
          Add New Course
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Title"
            value={newCourse.title}
            onChange={(e) =>
              setNewCourse({ ...newCourse, title: e.target.value })
            }
            className="p-3 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Category"
            value={newCourse.category}
            onChange={(e) =>
              setNewCourse({ ...newCourse, category: e.target.value })
            }
            className="p-3 border rounded-lg"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={newCourse.price}
            onChange={(e) =>
              setNewCourse({
                ...newCourse,
                price: parseFloat(e.target.value) || 0,
              })
            }
            className="p-3 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Image URL (e.g., placehold.co link)"
            value={newCourse.imageUrl}
            onChange={(e) =>
              setNewCourse({ ...newCourse, imageUrl: e.target.value })
            }
            className="p-3 border rounded-lg md:col-span-2"
          />
          <textarea
            placeholder="Details"
            value={newCourse.details}
            onChange={(e) =>
              setNewCourse({ ...newCourse, details: e.target.value })
            }
            className="p-3 border rounded-lg md:col-span-3"
          ></textarea>
        </div>
        <button
          onClick={handleAdd}
          className="mt-4 flex items-center bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
        >
          <Plus size={20} className="mr-2" /> Add Course
        </button>
      </div>

      {/* Course List for Editing/Deletion */}
      <h3 className="text-2xl font-semibold text-gray-700 mb-4">
        Manage Existing Courses ({courses.length})
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            isAdmin={true}
            onEdit={onCourseEdit}
            onDelete={onCourseDelete}
            // Dummy props for Card structure
            isLiked={false}
            isPurchased={false}
            onLike={() => {}}
            onBuy={() => {}}
          />
        ))}
      </div>
    </div>
  );
};

export default AdminView;
