const projects = [
  {
    title: "Vibetix",
    category: "Frontend Web Development",
    description: "Proyek pengembangan frontend aplikasi web Vibetix. Menampilkan implementasi antarmuka pengguna menggunakan teknologi web.",
    image: "/images/portofolio/vibetix.png",
    technologies: ["React.js", "Tailwind CSS"],
    demo: "https://frond-end-vibetix.vercel.app/",
  },
  {
    title: "E-Rapor",
    category: "Fullstack Web Development",
    description: "Aplikasi pengelolaan penilaian siswa yang membantu guru mengelola nilai PTS dan PAS serta rekapitulasi hasil belajar siswa.",
    image: "/images/portofolio/rapor.png",
    technologies: ["React.js", "Node.js", "MongoDB"],
    demo: "",
  },
  {
    title: "Coffee Shop",
    category: "Web Development",
    description: "Website coffee shop dengan tampilan menu produk untuk memberikan pengalaman menjelajahi pilihan menu secara online.",
    image: "/images/portofolio/coffee.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    demo: "",
  },
];

const Portofolio = () => {
  return (
    <section id="portfolio" className="bg-slate-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-regal-blue font-semibold mb-2">My Recent Work</p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">My Portfolio</h2>

          <div className="w-16 h-1 bg-regal-blue mx-auto mt-4 rounded-full" />

          <p className="text-gray-500 mt-5 max-w-xl mx-auto">Berikut beberapa proyek yang telah saya kerjakan sebagai bagian dari proses belajar dan pengembangan kemampuan Web Development.</p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group">
              {/* Project Image */}
              <div className="overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-52 object-cover group-hover:scale-105 transition duration-500" />
              </div>

              {/* Project Information */}
              <div className="p-6">
                <p className="text-sm text-regal-blue font-semibold mb-2">{project.category}</p>

                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>

                <p className="text-gray-600 text-sm leading-relaxed min-h-20">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="bg-slate-100 text-gray-600 text-xs font-medium px-3 py-2 rounded-md">
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-regal-blue font-semibold text-sm hover:text-blue-800 transition">
                      Live Demo
                      <span>↗</span>
                    </a>
                  ) : (
                    <span className="text-gray-400 text-sm">Demo belum tersedia</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portofolio;
