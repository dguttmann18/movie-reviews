package movie_reviews.repository.specification;

import movie_reviews.domain.MovieReview;
import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.JoinType;

public class MovieReviewSpecification {

  public static Specification<MovieReview> containsText(String value) {

    return (root, query, cb) -> {

      if (value == null || value.isBlank()) {
        return cb.conjunction();
      }

      String searchValue = "%" + value.trim().toLowerCase() + "%";

      var company = root.join("company", JoinType.LEFT);
      var location = root.join("location", JoinType.LEFT);

      query.distinct(true);

      return cb.or(
        cb.like(cb.lower(root.get("title")), searchValue),
        cb.like(cb.lower(root.get("review")), searchValue),
        cb.like(cb.lower(company.get("name")), searchValue),
        cb.like(cb.lower(location.get("name")), searchValue)
      );
    };
  }

  public static Specification<MovieReview> isActive() {

    return (root, query, cb) ->
      cb.isTrue(root.get("active"));
  }
}
