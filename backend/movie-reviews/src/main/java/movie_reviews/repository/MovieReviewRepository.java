package movie_reviews.repository;

import movie_reviews.domain.MovieReview;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MovieReviewRepository extends
  JpaRepository<MovieReview, Long>,
  JpaSpecificationExecutor<MovieReview> {

  @EntityGraph(attributePaths = {"company", "location"})
  Optional<MovieReview> findWithCompanyById(Long id);

  Page<MovieReview> findByActiveTrue(Pageable pageable);

  @Modifying
  @Query("UPDATE MovieReview m SET m.active = false WHERE m.id = :id")
  int deactivateReview(@Param("id") Long id);

  @EntityGraph(attributePaths = {"company", "location"})
  @Query("""
    SELECT m FROM MovieReview m
    WHERE m.active = true
    AND (
    (m.dateOfViewing >= COALESCE(:from, m.dateOfViewing)
    AND m.dateOfViewing <= COALESCE(:to, m.dateOfViewing))
    OR (m.dateOfViewing IS NULL
        AND COALESCE(:from, :to) IS NULL)
    )
  """)
  List<MovieReview> findActiveViewedBetween(
    @Param("from") LocalDate from,
    @Param("to") LocalDate to
  );

  @Query("""
    SELECT DISTINCT YEAR(m.dateOfViewing)
    FROM MovieReview m
    WHERE m.active = true
    AND m.dateOfViewing IS NOT NULL
    ORDER BY 1 DESC
  """)
  List<Integer> findYearsWithReviews();
}
