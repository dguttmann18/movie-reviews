package movie_reviews.repository;

import movie_reviews.domain.MovieReview;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MovieReviewRepository extends
  JpaRepository<MovieReview, Long>,
  JpaSpecificationExecutor<MovieReview> {

  @EntityGraph(attributePaths = {"company"})
  Optional<MovieReview> findWithCompanyById(Long id);

  @EntityGraph(attributePaths = {"company", "location"})
  @Override
  List<MovieReview> findAll(Specification<MovieReview> spec, Sort sort);

  @EntityGraph(attributePaths = {"company"})
  List<MovieReview> findAllByOrderByDateOfViewingDesc();

  @EntityGraph(attributePaths = {"company", "location"})
  List<MovieReview> findAllByActiveTrue(Sort sort);

  @Modifying
  @Query("UPDATE MovieReview m SET m.active = false WHERE m.id = :id")
  void deactivateReview(@Param("id") Long id);

  @EntityGraph(attributePaths = {"company", "location"})
  List<MovieReview> findDistinctByTitleContainingIgnoreCaseOrReviewContainingIgnoreCaseOrLocation_NameContainingIgnoreCaseOrCompany_NameContainingIgnoreCase(
    String title,
    String review,
    String location,
    String company,
    Sort sort
  );
}
