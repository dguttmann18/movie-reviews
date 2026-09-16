package movie_reviews.repository;

import movie_reviews.domain.MovieReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieReviewRepository extends JpaRepository<MovieReview, Long> {

  @Modifying
  @Query("UPDATE MovieReview m SET m.active = false WHERE m.movieReviewId = :id")
  void deactivateReview(@Param("id") Long id);

  @Query("SELECT DISTINCT c.name FROM Company c ORDER BY c.name ASC")
  List<String> getAllCompany();

  @Query("SELECT DISTINCT l.name FROM Location l ORDER BY l.name ASC")
  List<String> getAllLocations();

  @Query("SELECT DISTINCT m FROM MovieReview m LEFT JOIN m.company c WHERE m.title LIKE :value OR m.review LIKE :value OR m.location.name LIKE :value OR c.name LIKE :value")
  List<MovieReview> getAllContaining(@Param("value") String value);
}
