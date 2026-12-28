package movie_reviews.util;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import movie_reviews.domain.Category;
import movie_reviews.domain.Company;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.response.stats.*;

import java.time.YearMonth;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import java.util.stream.Stream;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class StatsCalculator {

  private static final Comparator<MovieReview> BY_DATE = Comparator.comparing(MovieReview::getDateOfViewing);

  private static final Comparator<MovieReview> HIGHEST =
    Comparator.comparingDouble(MovieReview::getRating)
      .thenComparing(MovieReview::getDateOfViewing,
        Comparator.nullsFirst(Comparator.naturalOrder()));

  private static final int TOP_LIMIT = 5;

  private static final Comparator<MovieReview> LOWEST =
    Comparator.comparingDouble(MovieReview::getRating)
      .thenComparing(MovieReview::getDateOfViewing,
        Comparator.nullsLast(Comparator.reverseOrder()));

  public static CategoryStats buildStats(Category category, List<MovieReview> reviews, List<MovieReview> previous) {
    List<MovieReview> dated = reviews.stream()
      .filter(review -> review.getDateOfViewing() != null)
      .toList();

    return new CategoryStats(
      category,
      reviews.size(),
      average(reviews),
      summary(reviews.stream().max(HIGHEST)),
      summary(reviews.stream().min(LOWEST)),
      summary(dated.stream().min(BY_DATE)),
      summary(dated.stream().max(BY_DATE)),
      ratingDistribution(reviews),
      perMonth(dated),
      topLocations(reviews),
      topCompanies(reviews),
      releaseDecades(reviews),
      compare(reviews, previous)
    );
  }

  private static Double average(List<MovieReview> reviews) {
    if (reviews.isEmpty()) {
      return null;
    }
    return round(reviews.stream().mapToDouble(MovieReview::getRating).average().orElseThrow());
  }

  private static List<RatingCount> ratingDistribution(List<MovieReview> reviews) {
    Map<Double, Long> counts = reviews.stream()
      .collect(Collectors.groupingBy(MovieReview::getRating, Collectors.counting()));

    return IntStream.rangeClosed(0, 20)
      .mapToDouble(i -> i / 2.0)
      .mapToObj(rating -> new RatingCount(rating, counts.getOrDefault(rating, 0L)))
      .toList();
  }

  private static List<MonthlyStats> perMonth(List<MovieReview> dated) {
    Map<YearMonth, List<MovieReview>> byMonth = dated.stream()
      .collect(Collectors.groupingBy(
        review -> YearMonth.from(review.getDateOfViewing()),
        TreeMap::new,
        Collectors.toList()));

    return byMonth.entrySet().stream()
      .map(entry -> new MonthlyStats(entry.getKey(), entry.getValue().size(),
        average(entry.getValue())))
      .toList();
  }

  private static double round(double value) {
    return Math.round(value * 100) / 100.0;
  }

  private static ReviewSummary summary(Optional<MovieReview> review) {
    return review
      .map(r -> new ReviewSummary(r.getId(), r.getTitle(), r.getRating(), r.getDateOfViewing(), r.getCategory()))
      .orElse(null);
  }

  private static List<NameCount> topLocations(List<MovieReview> reviews) {
    return top(reviews.stream()
      .filter(review -> review.getLocation() != null)
      .map(review -> review.getLocation().getName()));
  }

  private static List<NameCount> topCompanies(List<MovieReview> reviews) {
    return top(reviews.stream()
      .flatMap(review -> review.getCompany().stream())
      .map(Company::getName));
  }

  private static List<NameCount> top(Stream<String> names) {
    return names
      .collect(Collectors.groupingBy(name -> name, Collectors.counting()))
      .entrySet().stream()
      .map(entry -> new NameCount(entry.getKey(), entry.getValue()))
      .sorted(Comparator.comparingLong(NameCount::count).reversed()
        .thenComparing(NameCount::name))
      .limit(TOP_LIMIT)
      .toList();
  }

  private static List<NameCount> releaseDecades(List<MovieReview> reviews) {
    return reviews.stream()
      .map(MovieReview::getYearOfRelease)
      .filter(year -> year != null && year.matches("\\d{4}"))
      .map(year -> year.substring(0, 3) + "0s")
      .collect(Collectors.groupingBy(decade -> decade, TreeMap::new, Collectors.counting()))
      .entrySet().stream()
      .map(entry -> new NameCount(entry.getKey(), entry.getValue()))
      .toList();
  }

  private static PeriodComparison compare(List<MovieReview> reviews, List<MovieReview> previous) {
    if (previous == null) {
      return null;
    }

    Double current = average(reviews);
    Double before = average(previous);
    Double averageChange = current == null || before == null ? null : round(current - before);

    return new PeriodComparison(previous.size(), before, reviews.size() - previous.size(), averageChange);
  }
}
