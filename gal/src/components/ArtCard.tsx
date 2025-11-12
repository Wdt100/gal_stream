type ArtCardProps = {
  title: string;
  artist: string;
  imageUrl: string;
  price?: string;
};

const ArtCard = ({ title, artist, imageUrl, price }: ArtCardProps) => (
  <div className="bg-white rounded-lg shadow hover:shadow-lg transition">
    <img src={imageUrl} alt={title} className="w-full h-64 object-cover rounded-t-lg" />
    <div className="p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-500">by {artist}</p>
      {price && <p className="text-indigo-600 font-bold mt-2">{price}</p>}
    </div>
  </div>
);

export default ArtCard;
