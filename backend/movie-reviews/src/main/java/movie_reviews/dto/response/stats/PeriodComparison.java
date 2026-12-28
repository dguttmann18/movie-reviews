package movie_reviews.dto.response.stats;

public record PeriodComparison(
    long previousTotal,
    Double previousAverage,
    long totalChange,
    Double averageChange
) {}
