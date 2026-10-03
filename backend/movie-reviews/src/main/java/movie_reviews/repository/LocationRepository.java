package movie_reviews.repository;

import movie_reviews.domain.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {

  @Query("SELECT DISTINCT l.name FROM Location l WHERE l.active ORDER BY l.name ASC")
  List<String> getAllActiveLocations();

  @Query("SELECT l FROM Location l WHERE l.name = :name")
  Optional<Location> findByName(@Param("name") String name);

  @Query("SELECT l FROM Location l WHERE l.name LIKE :value AND l.active")
  List<Location> findAllActiveLike(@Param("value") String value);

  @Modifying
  @Query("UPDATE Location l SET l.active = false WHERE l.name = :value")
  void deactivateLocation(@Param("value") String value);
}
