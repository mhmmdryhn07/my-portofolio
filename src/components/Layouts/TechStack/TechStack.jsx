const technologies = [
  {
    name: "React.js",
    image: "/images/tech-stack/react.jpg",
  },
  {
    name: "Express.js",
    image: "/images/tech-stack/express.jpg",
  },
  {
    name: "MongoDB",
    image: "/images/tech-stack/mongodb.jpg",
  },
  {
    name: "TypeScript",
    image: "/images/tech-stack/ts.jpg",
  },
  {
    name: "Node.js",
    image: "/images/tech-stack/nodejs.jpg",
  },
  {
    name: "Tailwind CSS",
    image: "/images/tech-stack/tailwind.jpg",
  },
];

const TechStack = () => {
  return (
    <section id="tech-stack" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-regal-blue font-semibold mb-2">My Skills</p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Tech Stack</h2>

          <div className="w-16 h-1 bg-regal-blue mx-auto mt-4 rounded-full" />

          <p className="text-gray-500 mt-5 max-w-xl mx-auto">Teknologi yang saya gunakan dalam proses pengembangan aplikasi web, baik frontend maupun backend.</p>
        </div>

        {/* Technology Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {technologies.map((technology) => (
            <div
              key={technology.name}
              className="group flex flex-col items-center justify-center gap-4 p-6 bg-slate-50 border border-slate-200 rounded-xl hover:border-regal-blue hover:shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <div className="w-20 h-20 flex items-center justify-center">
                <img src={technology.image} alt={technology.name} className="w-full h-full object-contain group-hover:scale-110 transition duration-300" />
              </div>

              <h3 className="text-sm font-semibold text-gray-700 group-hover:text-regal-blue transition">{technology.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
