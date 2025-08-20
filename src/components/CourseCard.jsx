import { Link } from "react-router-dom";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 transition">
      <img src={course.image} alt={course.title} className="w-full h-40 object-contain" />
      <div className="p-4">
        <h2 className="text-xl font-bold">{course.title}</h2>
        <p className="text-gray-600 mb-3">{course.shortDesc}</p>
        <Link 
          to={`/courses/${course.id}`} 
          className="text-blue-600 font-semibold hover:underline"
        >
          View Course →
        </Link>
      </div>
    </div>
  );
}
