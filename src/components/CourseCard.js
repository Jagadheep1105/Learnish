import React, { useState } from 'react';
import { Heart, ShoppingCart, Trash, Edit, Save } from 'lucide-react';

const CourseCard = ({
  course,
  isLiked,
  isPurchased,
  onLike,
  onBuy,
  isAdmin,
  onEdit,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCourse, setEditedCourse] = useState(course);

  const handleSave = () => {
    onEdit(editedCourse);
    setIsEditing(false);
  };

  const handleEditChange = (e) => {
    setEditedCourse({ ...editedCourse, [e.target.name]: e.target.value });
  };

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-xl shadow-xl border-2 border-indigo-500/50 transition duration-300">
        <h3 className="font-bold text-lg mb-2 text-indigo-700">
          Editing Course
        </h3>
        <input
          name="title"
          value={editedCourse.title}
          onChange={handleEditChange}
          className="w-full mb-2 p-2 border rounded"
          placeholder="Title"
        />
        <input
          name="category"
          value={editedCourse.category}
          onChange={handleEditChange}
          className="w-full mb-2 p-2 border rounded"
          placeholder="Category"
        />
        <textarea
          name="details"
          value={editedCourse.details}
          onChange={handleEditChange}
          className="w-full mb-2 p-2 border rounded"
          placeholder="Details"
          rows="3"
        ></textarea>
        <input
          name="price"
          type="number"
          value={editedCourse.price}
          onChange={handleEditChange}
          className="w-full mb-2 p-2 border rounded"
          placeholder="Price"
        />
        <div className="flex justify-end space-x-2 mt-3">
          <button
            onClick={handleSave}
            className="flex items-center bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 transition"
          >
            <Save size={16} className="mr-1" /> Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="flex items-center bg-gray-400 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-xl hover:shadow-2xl transition duration-300 flex flex-col">
      <img
        src={course.imageUrl}
        alt={course.title}
        className="w-full h-32 object-cover rounded-t-xl mb-3"
      />
      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-1">
        {course.category}
      </span>
      <h3 className="font-bold text-xl mb-2 text-gray-800">{course.title}</h3>
      <p className="text-sm text-gray-600 mb-4 flex-grow">{course.details}</p>
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
        <span className="text-2xl font-extrabold text-green-600">
          ${course.price.toFixed(2)}
        </span>
        <div className="flex space-x-2">
          {isAdmin ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-indigo-500 hover:text-indigo-700 rounded-full hover:bg-indigo-100 transition"
                title="Edit Course"
              >
                <Edit size={20} />
              </button>
              <button
                onClick={() => onDelete(course.id)}
                className="p-2 text-red-500 hover:text-red-700 rounded-full hover:bg-red-100 transition"
                title="Delete Course"
              >
                <Trash size={20} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => onLike(course.id, !isLiked)}
                className={`p-2 rounded-full transition ${
                  isLiked
                    ? "text-red-500 bg-red-100"
                    : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                }`}
                title={isLiked ? "Unlike" : "Like"}
              >
                <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
              </button>
              <button
                onClick={() => onBuy(course.id)}
                disabled={isPurchased}
                className={`flex items-center px-4 py-2 rounded-lg font-semibold transition shadow-md ${
                  isPurchased
                    ? "bg-gray-400 text-white cursor-not-allowed"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
                title={isPurchased ? "Already Purchased" : "Buy Now"}
              >
                {isPurchased ? (
                  "Purchased"
                ) : (
                  <>
                    <ShoppingCart size={16} className="mr-2" />
                    Buy Now
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;

