package movie_reviews.dto.response.stats;

import movie_reviews.domain.Category;

import java.util.List;

public record CategoryStats(
        Category category,
        long totalReviews,
        Double averageRating,
        ReviewSummary highestRated,
        ReviewSummary lowestRated,
        ReviewSummary firstReview,
        ReviewSummary latestReview,
        List<RatingCount> ratingDistribution,
        List<MonthlyStats> perMonth,
        List<NameCount> topLocations,
        List<NameCount> topCompanies,
        List<NameCount> releaseDecades,
        PeriodComparison comparison
) {}
