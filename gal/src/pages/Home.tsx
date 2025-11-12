
import { Link } from "react-router-dom";

const Home = () => (
  <section className="text-center py-20 bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
    <h1 className="text-5xl font-bold mb-4">Welcome to DigiGallery</h1>
    <p className="text-lg mb-8">Discover, collect, and sell extraordinary digital artworks.</p>
    <Link
      to="/gallery"
      className="bg-white text-indigo-600 font-semibold py-3 px-6 rounded-md shadow hover:bg-gray-200"
    >
      Explore Now
    </Link>
  </section>
);

export default Home;
