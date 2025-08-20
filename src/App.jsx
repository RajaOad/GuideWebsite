import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Footer from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Header />
      <div className="flex flex-col min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        {/* Nested route for topics */}
        <Route path="/courses/:id/*" element={<CourseDetail />} />
      </Routes>
      </div>
      <Footer />
    </Router>
  );
}
