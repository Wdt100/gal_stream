import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center px-6 py-3">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          DigiGallery
        </Link>
        <div className="space-x-6">
          <Link to="/" className="hover:text-indigo-500">Home</Link>
          <Link to="/gallery" className="hover:text-indigo-500">Gallery</Link>
          <Link to="/upload" className="hover:text-indigo-500">Upload</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
