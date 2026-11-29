import { FaGithub, FaInstagram, FaTiktok, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const socialMedia = [
  {
    name: "Instagram",
    icon: FaInstagram,
    link: "https://www.instagram.com/__mhmmdryhn/",
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    link: "",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    link: "https://github.com/mhmmdryhn07",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    link: "https://wa.me/628xxxxxxxxxx",
  },
];

const Contact = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-sky-400 font-semibold mb-2">Get In Touch</p>

          <h2 className="text-3xl md:text-4xl font-bold">Contact Me</h2>

          <div className="w-16 h-1 bg-sky-500 mx-auto mt-4 rounded-full" />

          <p className="text-gray-400 mt-5 max-w-xl mx-auto">Tertarik untuk bekerja sama atau berdiskusi mengenai pengembangan web? Jangan ragu untuk menghubungi saya.</p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Personal Information */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-3">Muhamad Reyhan</h3>

            <p className="text-gray-400 mb-8">Junior Fullstack Web Developer</p>

            <div className="flex flex-col gap-5 items-center md:items-start">
              <a href="mailto:muhammdreyhan650@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-sky-400 transition">
                <FaEnvelope className="text-sky-400 text-xl" />
                <span>muhammdreyhan650@gmail.com</span>
              </a>

              <div className="flex items-center gap-4 text-gray-300">
                <FaMapMarkerAlt className="text-sky-400 text-xl" />
                <span>Kota Tangerang, Banten</span>
              </div>
            </div>

            <a href="mailto:muhammdreyhan650@gmail.com" className="inline-block mt-8 bg-sky-600 hover:bg-sky-700 px-7 py-3 rounded-lg font-semibold transition duration-300">
              Send Me an Email
            </a>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h3 className="text-xl font-bold mb-8">Connect With Me</h3>

            <div className="flex justify-center gap-5 flex-wrap">
              {socialMedia.map((social) => {
                const Icon = social.icon;

                if (!social.link) return null;

                return (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-14 h-14 flex items-center justify-center rounded-xl bg-gray-800 text-gray-300 text-2xl hover:bg-sky-600 hover:text-white hover:-translate-y-2 transition duration-300"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>

            <p className="text-gray-500 text-sm mt-8">Feel free to connect with me through my social media.</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-6 px-6 text-center">
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Muhamad Reyhan. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Contact;
