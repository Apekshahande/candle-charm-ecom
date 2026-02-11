import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  image: string;
  rating: number;
  review: string;
}

const TestimonialCard = ({ name, image, rating, review }: TestimonialCardProps) => {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-card">
      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating
                ? 'fill-candle-flame text-candle-flame'
                : 'text-muted-foreground/30'
            }`}
          />
        ))}
      </div>
      
      {/* Review */}
      <p className="text-muted-foreground font-light leading-relaxed mb-6">
        "{review}"
      </p>
      
      {/* Customer Info */}
      <div className="flex items-center gap-3">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-light text-foreground">{name}</h4>
          <p className="text-sm text-muted-foreground">Verified Customer</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
