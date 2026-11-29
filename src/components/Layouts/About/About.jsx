const About = () => {
  return (
    <section id="about" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-regal-blue font-semibold mb-2">Get to Know Me</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">About Me</h2>
          <div className="w-16 h-1 bg-regal-blue mx-auto mt-4 rounded-full" />
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Description */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-5">I'm Muhamad Reyhan</h3>

            <p className="text-gray-600 leading-relaxed mb-5">Saya merupakan lulusan Teknik Informatika yang memiliki ketertarikan pada pengembangan aplikasi web, khususnya Frontend dan Backend Development.</p>

            <p className="text-gray-600 leading-relaxed mb-5">
              Saya memiliki pengalaman dalam membangun aplikasi web menggunakan React.js, TypeScript, Node.js, Express.js, dan MongoDB. Saya juga memahami pengembangan REST API, pengelolaan database, serta integrasi antara frontend dan
              backend.
            </p>

            <p className="text-gray-600 leading-relaxed">Saya senang mempelajari teknologi baru, mengembangkan kemampuan teknis, dan membangun aplikasi yang fungsional serta mudah digunakan.</p>
          </div>

          {/* Information */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="text-regal-blue font-bold mb-3">Education</h4>
              <p className="font-semibold text-gray-800">Teknik Informatika</p>
              <p className="text-sm text-gray-500 mt-2">Sarjana (S1)</p>
              <p className="text-sm text-gray-500">Lulus Juli 2026</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="text-regal-blue font-bold mb-3">Academic Score</h4>
              <p className="text-3xl font-bold text-gray-800">
                3.63
                <span className="text-base text-gray-500">/4.00</span>
              </p>
              <p className="text-sm text-gray-500 mt-2">Grade Point Average</p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 sm:col-span-2">
              <h4 className="text-regal-blue font-bold mb-4">Areas of Interest</h4>

              <div className="flex flex-wrap gap-2">
                {["Frontend Development", "Backend Development", "REST API", "Database Management"].map((item) => (
                  <span key={item} className="bg-blue-100 text-regal-blue px-3 py-2 rounded-lg text-sm font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
