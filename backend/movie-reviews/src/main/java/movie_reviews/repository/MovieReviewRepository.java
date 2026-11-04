package movie_reviews.repository;

import movie_reviews.domain.MovieReview;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MovieReviewRepository extends JpaRepository<MovieReview, Long> {

  @Query("SELECT m FROM MovieReview m LEFT JOIN FETCH m.company WHERE m.id = :id")
  Optional<MovieReview> findByIdWithCompany(@Param("id") Long id);

  @Query("SELECT DISTINCT m FROM MovieReview m LEFT JOIN FETCH m.company ORDER BY dateOfViewing DESC")
  List<MovieReview> findAllWithCompany();

  @EntityGraph(attributePaths = {"company", "location"})
  List<MovieReview> findAllByActiveTrue(Sort sort);

  @Modifying
  @Query("UPDATE MovieReview m SET m.active = false WHERE m.id = :id")
  void deactivateReview(@Param("id") Long id);

  @Query("SELECT DISTINCT m FROM MovieReview m LEFT JOIN FETCH m.company c " +
    "WHERE m.title LIKE CONCAT('%', :value, '%') " +
    "OR m.review LIKE CONCAT('%', :value, '%') " +
    "OR m.location.name LIKE CONCAT('%', :value, '%') " +
    "OR c.name LIKE CONCAT('%', :value, '%')")
  List<MovieReview> getAllContaining(@Param("value") String value);
}
