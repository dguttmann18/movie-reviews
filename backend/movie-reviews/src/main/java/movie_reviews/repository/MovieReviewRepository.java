package movie_reviews.repository;

import movie_reviews.domain.MovieReview;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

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
}
