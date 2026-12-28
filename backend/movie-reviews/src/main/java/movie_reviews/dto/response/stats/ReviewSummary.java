package movie_reviews.dto.response.stats;

import movie_reviews.domain.Category;

import java.time.LocalDate;

public record ReviewSummary(
    Long id,
    String title,
    double rating,
    LocalDate dateOfViewing,
    Category category
) {}
