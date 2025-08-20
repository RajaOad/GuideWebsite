import { useParams, Link, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import KeyTerms from "../components/KeyTerms";

const courses = [
  {
    id: 1,
    title: "Python Basics",
    image: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    topics: [
      {
        id: "intro",
        title: "Introduction",
        content: "Python is an interpreted, high-level programming language...",
        video: "https://www.youtube.com/embed/kqtD5dpn9C8",
        component: <KeyTerms />
      },
      {
        id: "variables",
        title: "Variables",
        content: "Variables are used to store data values in Python...",
        video: "https://www.youtube.com/embed/AaGK-fj-BAM"
      },
      {
        id: "loops",
        title: "Loops",
        content: "Loops are used for repeating tasks in Python...",
        video: "https://www.youtube.com/embed/6iF8Xb7Z3wQ"
      },

    ]
  }
];

function TopicPage({ topic }) {
  return (
    <div className="p-2 md:p-6">
      <h2 className="text-2xl font-bold mb-4">{topic.title}</h2>
      {topic.component ? (
        topic.component
      ) : (
        <>
          <p className="text-gray-700 mb-6">{topic.content}</p>
          
        </>
      )}
    </div>
  );
}

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));
  const [isOpen, setIsOpen] = useState(false);

  if (!course) return <h2 className="p-8">Course not found</h2>;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar (hidden on small screens unless toggled) */}
      <aside
        className={`fixed md:static z-20 top-0 left-0 h-full w-64 bg-gray-100 border-r p-6 transform 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 md:translate-x-0`}
      >
        <h1 className="text-xl font-bold mb-6">{course.title}</h1>
        <ul className="space-y-3">
          {course.topics.map(topic => (
            <li key={topic.id}>
              <Link
                to={`/courses/${course.id}/${topic.id}`}
                className="block p-2 rounded hover:bg-blue-200"
                onClick={() => setIsOpen(false)} // auto close on mobile
              >
                {topic.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Toggle button (only on mobile) */}
      <button
        className="absolute top-2 left-4 z-30 p-2 bg-blue-600 text-white rounded-md md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Main Content */}
      <main className="flex-1 p-6 md:ml-0 ml-0 md:pl-6">
        <Routes>
          <Route path="" element={<Navigate to={course.topics[0].id} replace />} />
          {course.topics.map(topic => (
            <Route key={topic.id} path={topic.id} element={<TopicPage topic={topic} />} />
          ))}
        </Routes>
      </main>
    </div>
  );
}
