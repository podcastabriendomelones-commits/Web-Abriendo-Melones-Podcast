/* ============================================================
   Star Rating Component - Abriendo Melones
   Design: Neo-Tattoo Underground
   Interactive star rating system with local storage
   ============================================================ */

import { useState, useEffect } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  episodeNumber: string;
  onRatingChange?: (rating: number) => void;
}

export default function StarRating({ episodeNumber, onRatingChange }: StarRatingProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [averageRating, setAverageRating] = useState(0);

  // Load ratings from localStorage on mount
  useEffect(() => {
    const storedRatings = localStorage.getItem(`episode-${episodeNumber}-ratings`);
    const storedTotal = localStorage.getItem(`episode-${episodeNumber}-total`);
    const userRating = localStorage.getItem(`episode-${episodeNumber}-userRating`);

    if (storedRatings && storedTotal) {
      const total = parseInt(storedTotal);
      const sum = parseFloat(storedRatings);
      setTotalRatings(total);
      setAverageRating(total > 0 ? sum / total : 0);
    }

    if (userRating) {
      setRating(parseInt(userRating));
    }
  }, [episodeNumber]);

  const handleStarClick = (value: number) => {
    setRating(value);
    onRatingChange?.(value);

    // Save user rating
    localStorage.setItem(`episode-${episodeNumber}-userRating`, value.toString());

    // Update average rating
    const storedRatings = localStorage.getItem(`episode-${episodeNumber}-ratings`);
    const storedTotal = localStorage.getItem(`episode-${episodeNumber}-total`);

    let currentSum = storedRatings ? parseFloat(storedRatings) : 0;
    let currentTotal = storedTotal ? parseInt(storedTotal) : 0;

    // If user already rated, subtract old rating
    const oldRating = localStorage.getItem(`episode-${episodeNumber}-userRating`);
    if (oldRating) {
      currentSum -= parseInt(oldRating);
    } else {
      currentTotal += 1;
    }

    // Add new rating
    currentSum += value;

    localStorage.setItem(`episode-${episodeNumber}-ratings`, currentSum.toString());
    localStorage.setItem(`episode-${episodeNumber}-total`, currentTotal.toString());

    setTotalRatings(currentTotal);
    setAverageRating(currentTotal > 0 ? currentSum / currentTotal : 0);
  };

  return (
    <div className="flex flex-col gap-2">
      {/* Star Rating Display */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleStarClick(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="transition-transform duration-200 hover:scale-110 focus:outline-none"
              style={{ cursor: "pointer" }}
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={18}
                className="transition-colors duration-200"
                style={{
                  fill:
                    star <= (hoverRating || rating)
                      ? "oklch(0.87 0.22 130)"
                      : "transparent",
                  color:
                    star <= (hoverRating || rating)
                      ? "oklch(0.87 0.22 130)"
                      : "oklch(0.50 0.01 285)",
                  strokeWidth: 1.5,
                }}
              />
            </button>
          ))}
        </div>

        {/* Rating Stats */}
        <div className="text-xs" style={{ color: "oklch(0.60 0.01 285)" }}>
          {totalRatings > 0 ? (
            <>
              <span style={{ color: "oklch(0.87 0.22 130)" }}>
                {averageRating.toFixed(1)}
              </span>
              <span> ({totalRatings})</span>
            </>
          ) : (
            <span>Sin valoraciones</span>
          )}
        </div>
      </div>

      {/* User Rating Indicator */}
      {rating > 0 && (
        <div className="text-xs" style={{ color: "oklch(0.87 0.22 130)" }}>
          Tu valoración: {rating} ⭐
        </div>
      )}
    </div>
  );
}
