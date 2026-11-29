import { useEffect, useState } from "react";

const positions = ["Front End Web Developer", "Back End Web Developer", "Fullstack Web Developer"];

const Home = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [positionIndex, setPositionIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPosition = positions[positionIndex];

  // Typewriter Effect
  useEffect(() => {
    const delay = !isDeleting && index === currentPosition.length ? 1200 : isDeleting ? 50 : 90;

    const timer = setTimeout(() => {
      setText(currentPosition.substring(0, index));

      if (!isDeleting && index === currentPosition.length) {
        setIsDeleting(true);
      } else if (isDeleting && index === 0) {
        setIsDeleting(false);
        setPositionIndex((prev) => (prev + 1) % positions.length);
      } else {
        setIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [index, isDeleting, currentPosition]);

  return (
    <section id="home" className="min-h-[calc(100vh-4.25rem)] bg-slate-100 flex items-center overflow-hidden">
      <div className="max-w-6xl w-full mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* Introduction */}
        <div className="text-center lg:text-left">
          <p className="text-regal-blue font-semibold text-lg mb-3 lg:mt-0 mt-5">Hello, I'm</p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-5">
            Muhamad <span className="text-regal-blue">Reyhan</span>
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 min-h-10 mb-5">
            {text}
            <span className="text-regal-blue animate-pulse">|</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
            Saya adalah lulusan Teknik Informatika yang berfokus pada Web Development. Memiliki ketertarikan dalam membangun aplikasi web menggunakan React.js, Node.js, Express.js, dan MongoDB. Saya senang mempelajari teknologi baru serta
            mengembangkan solusi web yang fungsional dan mudah digunakan.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a href="#portfolio" className="bg-regal-blue text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300">
              View My Projects
            </a>

            <a href="#contact" className="border-2 border-regal-blue text-regal-blue px-7 py-3 rounded-lg font-semibold hover:bg-regal-blue hover:text-white transition duration-300">
              Contact Me
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center items-center">
          <div className="relative w-[280px] sm:w-[350px] lg:w-[420px] aspect-square flex items-center justify-center">
            <img src="/images/blob.svg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-contain" />

            <img src="/images/hero.png" alt="Muhamad Reyhan" className="relative z-10 w-[75%] h-[85%] object-cover object-top rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
