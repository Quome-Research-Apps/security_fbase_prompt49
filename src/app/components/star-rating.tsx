import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
};

const StarRating = ({ rating, totalStars = 5, className }: StarRatingProps) => {
  const fullStars = Math.floor(rating);
  const partialStarFill = Math.round((rating % 1) * 100);

  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: totalStars }, (_, i) => {
        const starNumber = i + 1;
        if (starNumber <= fullStars) {
          return (
            <Star key={i} className="w-4 h-4 text-accent fill-accent" />
          );
        }
        if (starNumber === fullStars + 1 && partialStarFill > 0) {
          return (
            <div key={i} className="relative w-4 h-4">
              <Star className="w-4 h-4 text-accent" />
              <div
                className="absolute top-0 left-0 h-full overflow-hidden"
                style={{ width: `${partialStarFill}%` }}
              >
                <Star className="w-4 h-4 text-accent fill-accent" />
              </div>
            </div>
          );
        }
        return <Star key={i} className="w-4 h-4 text-muted" />;
      })}
    </div>
  );
};

export default StarRating;
