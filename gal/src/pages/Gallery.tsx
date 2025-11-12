import ArtCard from "../components/ArtCard";

const Gallery = () => {
  const artworks = [
    { title: "Sunset Dreams", artist: "Alice Smith", imageUrl: "/art1.jpg", price: "$250" },
    { title: "Neon City", artist: "Bob Lee", imageUrl: "/art2.jpg", price: "$300" },
  ];

  return (
    <div className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-6">Explore the Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {artworks.map((art, index) => (
          <ArtCard key={index} {...art} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
