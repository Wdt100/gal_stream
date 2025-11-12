const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
        <h2 className="text-lg font-semibold text-white">DigiGallery</h2>
        <p className="text-sm mt-3 sm:mt-0">
          © {new Date().getFullYear()} DigiGallery. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-3 sm:mt-0">
          <a
            href="#"
            className="hover:text-indigo-400 transition"
            aria-label="Twitter"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a
            href="#"
            className="hover:text-indigo-400 transition"
            aria-label="Instagram"
          >
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a
            href="#"
            className="hover:text-indigo-400 transition"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
