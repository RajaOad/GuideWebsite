export default function Home() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl md:text-4xl font-bold mb-4">Welcome to Abhi Naam Nahi Rakha</h1>
      <p className="text-sm md:text-lg text-gray-700">
        Learn Python from scratch with examples, and real projects.
      </p>
      <div className="my-8 flex justify-center items-center">
      <img src={"img1.png"} alt={"Image 1"} className="w-full md:w-4/5 object-cover" />
      </div>

      <div className="my-8 flex justify-center items-center">
      <img src={"img3.png"} alt={"Image 2"} className="w-full md:w-4/5 object-cover" />
      </div>
    </div>
  );
}
