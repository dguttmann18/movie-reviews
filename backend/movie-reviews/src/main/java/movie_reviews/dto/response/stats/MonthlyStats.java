package movie_reviews.dto.response.stats;

import java.time.YearMonth;

public record MonthlyStats(
    YearMonth month,
    long count,
    Double averageRating
) {}
