package movie_reviews.dto.response.stats;

public record RatingCount(
   double rating,
   long count
) {}
