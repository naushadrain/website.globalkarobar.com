import { Star } from "lucide-react";


export const GetRandomRating = (productId: string) => {
    const seed = productId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const ratings = [3.5, 4, 4.5, 5];
    return ratings[seed % ratings.length];
};

export   const RenderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-orange-400 text-orange-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <div key={i} className="relative w-3 h-3 md:w-4 md:h-4">
            <Star className="w-3 h-3 md:w-4 md:h-4 text-orange-400 absolute" />
            <div className="overflow-hidden w-1/2 absolute">
              <Star className="w-3 h-3 md:w-4 md:h-4 fill-orange-400 text-orange-400" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} className="w-3 h-3 md:w-4 md:h-4 text-gray-300" />
        );
      }
    }
    return stars;
  };