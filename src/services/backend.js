
import { MOCK_COURSES } from '../data/mockCourses';
import { MOCK_FEEDBACK } from '../data/mockFeedback';

let courses = [...MOCK_COURSES];
let feedback = [...MOCK_FEEDBACK];

// User data stored by userId
const userLikes = {};
const userPurchases = {};

// Simulate delay
const delay = (ms) => new Promise(res => setTimeout(res, ms));

export const backend = {
  // Courses
  getCourses: async () => {
    await delay(200);
    return [...courses];
  },
  addCourse: async (courseData) => {
    await delay(200);
    const newCourse = { ...courseData, id: (Math.random() * 1e9).toFixed(0) };
    courses.push(newCourse);
    return newCourse;
  },
  editCourse: async (courseData) => {
    await delay(200);
    const idx = courses.findIndex(c => c.id === courseData.id);
    if (idx === -1) throw new Error("Course not found");
    courses[idx] = { ...courseData };
    return courses[idx];
  },
  deleteCourse: async (courseId) => {
    await delay(200);
    courses = courses.filter(c => c.id !== courseId);
  },

  // Feedback
  getFeedback: async () => {
    await delay(200);
    return [...feedback];
  },

  // Likes
  getUserLikes: async (userId) => {
    await delay(100);
    return userLikes[userId] ? [...userLikes[userId]] : [];
  },
  likeCourse: async (userId, courseId) => {
    await delay(100);
    if (!userLikes[userId]) userLikes[userId] = [];
    if (!userLikes[userId].includes(courseId)) userLikes[userId].push(courseId);
  },
  unlikeCourse: async (userId, courseId) => {
    await delay(100);
    if (!userLikes[userId]) return;
    userLikes[userId] = userLikes[userId].filter(id => id !== courseId);
  },

  // Purchases
  getUserPurchases: async (userId) => {
    await delay(100);
    return userPurchases[userId] ? [...userPurchases[userId]] : [];
  },
  buyCourse: async (userId, courseId) => {
    await delay(100);
    if (!userPurchases[userId]) userPurchases[userId] = [];
    if (userPurchases[userId].includes(courseId)) throw new Error("Already purchased");
    userPurchases[userId].push(courseId);
  },
};
