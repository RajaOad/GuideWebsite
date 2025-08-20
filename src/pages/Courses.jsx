import CourseCard from "../components/CourseCard";

const courses = [
  {
    id: 1,
    title: "Python Basics",
    shortDesc: "Learn syntax, variables, and loops.",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    description: "Full details of Python Basics course...",
    video: "https://www.youtube.com/embed/kqtD5dpn9C8"
  },

];

export default function Courses() {
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
