export default function CourseVideo({ src }) {
  return (
    <div className="p-4">
      <iframe
        className="w-full max-w-xl aspect-video rounded-xl shadow-lg"
        src={src}
        title="Course Video"
        allowFullScreen
      />
    </div>
  );
}
