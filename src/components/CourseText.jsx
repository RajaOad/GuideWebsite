export default function CourseText({ title, description }) {
  return (
    <div className="p-4 bg-gray-100 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-700">{description}</p>
    </div>
  );
}
