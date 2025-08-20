export default function CourseImage({ src, caption }) {
  return (
    <div className="p-4">
      <img src={src} alt={caption} className="rounded-xl shadow-lg w-full max-w-md" />
      <p className="text-center mt-2 text-gray-600">{caption}</p>
    </div>
  );
}
