import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <nav className="flex justify-center md:justify-between items-center max-w-6xl mx-auto">
        <h1 className="hidden md:block text-2xl  font-bold ml-12 md:ml-0">Abhi Naam Nahi Rakha</h1>
        <ul className="flex space-x-6 text-lg">
          <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
          <li><Link to="/about" className="hover:text-yellow-300">About</Link></li>
          <li><Link to="/courses" className="hover:text-yellow-300">Courses</Link></li>
        </ul>
      </nav>
    </header>
  );
}
