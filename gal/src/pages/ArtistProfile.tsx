import { useParams } from "react-router-dom";
import ArtCard from "../components/ArtCard";

const ArtistProfile = () => {
  const { id } = useParams<{ id: string }>();

  // Mock artist data (you can replace this with API calls later)
  const artist = {
    id,
    name: "Sophia Turner",
    avatar: "https://i.pravatar.cc/150?img=47",
    bio: "Digital illustrator and NFT creator exploring vibrant colors and surrealism. Based in Berlin, Germany.",
    followers: 1280,
    artworks: [
      {
        title: "Dreamscape",
        imageUrl: "/art1.jpg",
        price: "$200",
      },
      {
        title: "Cosmic Bloom",
        imageUrl: "/art2.jpg",
        price: "$350",
      },
      {
        title: "Whispers of Time",
        imageUrl: "/art3.jpg",
        price: "$150",
      },
    ],
  };

  return (
    <div className="container mx-auto px-6 py-10">
      {/* Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <img
          src={artist.avatar}
          alt={artist.name}
          className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
        />
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800">{artist.name}</h2>
          <p className="text-gray-600 mt-2">{artist.bio}</p>
          <p className="text-sm text-gray-500 mt-2">
            Followers: <span className="font-semibold">{artist.followers}</span>
          </p>
        </div>
      </div>

      {/* Artworks Section */}
      <h3 className="text-2xl font-semibold mb-6">Artworks by {artist.name}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {artist.artworks.map((art, index) => (
          <ArtCard
            key={index}
            title={art.title}
            artist={artist.name}
            imageUrl={art.imageUrl}
            price={art.price}
          />
        ))}
      </div>
    </div>
  );
};

export default ArtistProfile;
