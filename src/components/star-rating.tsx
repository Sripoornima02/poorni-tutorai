import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  className?: string;
  size?: number;
}

export default function StarRating({ rating, maxRating = 5, className, size=16 }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const partialStar = rating % 1;
  const emptyStars = maxRating - Math.ceil(rating);

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="text-accent" fill="currentColor" style={{width: size, height: size}} />
      ))}
      {partialStar > 0 && (
        <div className="relative">
            <Star className="text-accent/30" fill="currentColor" style={{width: size, height: size}} />
            <div className="absolute top-0 left-0 overflow-hidden" style={{ width: `${partialStar * 100}%` }}>
                <Star className="text-accent" fill="currentColor" style={{width: size, height: size}} />
            </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="text-accent/30" fill="currentColor" style={{width: size, height: size}} />
      ))}
    </div>
  );
}
