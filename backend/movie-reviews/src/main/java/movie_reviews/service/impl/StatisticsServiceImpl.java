package movie_reviews.service.impl;

import lombok.RequiredArgsConstructor;
import movie_reviews.domain.Category;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.response.StatsResponse;
import movie_reviews.dto.response.stats.CategoryStats;
import movie_reviews.exception.InvalidStatsRangeException;
import movie_reviews.repository.MovieReviewRepository;
import movie_reviews.service.StatisticsService;
import movie_reviews.util.StatsCalculator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.temporal.ChronoUnit;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StatisticsServiceImpl implements StatisticsService {

  private final MovieReviewRepository movieReviewRepository;

  private static List<MovieReview> only(Category category, List<MovieReview> reviews) {
    if (reviews == null) return null;
    return reviews.stream()
      .filter(review -> review.getCategory() == category)
      .toList();
  }

  @Override
  public StatsResponse getStats(LocalDate from, LocalDate to) {
    if (from != null && to != null && from.isAfter(to)) {
      throw new InvalidStatsRangeException(from, to);
    }

    List<MovieReview> previous = findPreviousPeriod(from, to);
    List<MovieReview> reviews = movieReviewRepository.findActiveViewedBetween(from, to);

    CategoryStats overall = StatsCalculator.buildStats(null, reviews, previous);
    List<CategoryStats> byCategory = Arrays.stream(Category.values())
      .map(category -> StatsCalculator.buildStats(category, only(category, reviews), only(category, previous)))
      .toList();

    return new StatsResponse(from, to, overall, byCategory);
  }

  @Override
  public List<Integer> getYears() {
    return movieReviewRepository.findYearsWithReviews();
  }

  private List<MovieReview> findPreviousPeriod(LocalDate from, LocalDate to) {
    if (from == null || to == null) {
      return null;
    }

    boolean wholeMonths = from.getDayOfMonth() == 1
      && to.equals(YearMonth.from(to).atEndOfMonth());

    LocalDate previousFrom = wholeMonths
      ? from.minusMonths(ChronoUnit.MONTHS.between(from, to.plusDays(1)))
      : from.minusDays(ChronoUnit.DAYS.between(from, to) + 1);

    return movieReviewRepository.findActiveViewedBetween(previousFrom, from.minusDays(1));
  }

}
