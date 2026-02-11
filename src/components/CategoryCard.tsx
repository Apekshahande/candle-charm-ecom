import { useNavigate } from 'react-router-dom';

interface CategoryCardProps {
  title: string;
  image: string;
  href: string;
}

const CategoryCard = ({ title, image, href }: CategoryCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(href)}
      className="group relative overflow-hidden rounded-2xl cursor-pointer h-64 transition-all duration-300 hover:shadow-warm hover:-translate-y-1"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
      
      {/* Title */}
      <div className="absolute inset-0 flex items-end p-6">
        <h3 className="text-white text-2xl font-light tracking-wide">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCard;
