package movie_reviews.repository.specification;

import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import movie_reviews.domain.Company;
import movie_reviews.domain.Location;
import movie_reviews.domain.MovieReview;
import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.JoinType;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class MovieReviewSpecification {

  public static Specification<MovieReview> isActive() {
    return (root, query, cb) -> cb.isTrue(root.get("active"));
  }

  public static Specification<MovieReview> matches(String value) {
    return (root, query, cb) -> {
      if (value == null || value.isBlank()) {
        return cb.conjunction();
      }
      String pattern = "%" + value.trim().toLowerCase() + "%";

      Join<MovieReview, Location> location = root.join("location", JoinType.LEFT);

      Subquery<Integer> companyMatch = query.subquery(Integer.class);
      Root<MovieReview> review = companyMatch.correlate(root);
      Join<MovieReview, Company> company = review.join("company");
      companyMatch.select(cb.literal(1))
              .where(cb.like(cb.lower(company.get("name")), pattern));

      return cb.or(
              cb.like(cb.lower(root.get("title")), pattern),
              cb.like(cb.lower(root.get("review")), pattern),
              cb.like(cb.lower(location.get("name")), pattern),
              cb.exists(companyMatch));
    };
  }

}
