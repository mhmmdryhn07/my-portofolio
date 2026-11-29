const certificates = [
  {
    title: "MERN Stack Development",
    issuer: "WPU Course",
    image: "/images/certificate/mern.jpeg",
  },
  {
    title: "Dasar AI",
    issuer: "Dicoding",
    image: "/images/certificate/ai.jpeg",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding",
    image: "/images/certificate/python.jpeg",
  },
  {
    title: "Cyber Security",
    issuer: "Certificate",
    image: "/images/certificate/cyber.png",
  },
  {
    title: "Unified Modeling Language (UML)",
    issuer: "Certificate",
    image: "/images/certificate/uml.png",
  },
];

const Certificate = () => {
  return (
    <section id="certificate" className="bg-slate-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-regal-blue font-semibold mb-2">My Achievements</p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Certificates</h2>

          <div className="w-16 h-1 bg-regal-blue mx-auto mt-4 rounded-full" />

          <p className="text-gray-500 mt-5 max-w-xl mx-auto">Beberapa sertifikat pelatihan dan pembelajaran yang telah saya ikuti untuk meningkatkan kemampuan dan pengetahuan di bidang teknologi.</p>
        </div>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((certificate) => (
            <div key={certificate.title} className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">
              {/* Certificate Image */}
              <div className="h-56 bg-white p-4 flex items-center justify-center">
                <img src={certificate.image} alt={certificate.title} className="w-full h-full object-contain" />
              </div>

              {/* Certificate Information */}
              <div className="p-5 border-t border-slate-100">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{certificate.title}</h3>

                <p className="text-sm text-gray-500 mb-5">{certificate.issuer}</p>

                <a href={certificate.image} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-regal-blue font-semibold text-sm hover:text-blue-800 transition">
                  View Certificate
                  <span>↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificate;
