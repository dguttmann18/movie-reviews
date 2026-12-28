package movie_reviews.dto.response;

import movie_reviews.dto.response.stats.CategoryStats;

import java.time.LocalDate;
import java.util.List;

public record StatsResponse (
  LocalDate from,
  LocalDate to,
  CategoryStats overall,
  List<CategoryStats> byCategory
) {}