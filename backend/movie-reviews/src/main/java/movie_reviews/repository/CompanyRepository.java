package movie_reviews.repository;

import movie_reviews.domain.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {

  @Query("SELECT DISTINCT c.name FROM Company c WHERE c.active ORDER BY c.name ASC")
  List<String> getAllActiveCompany();

  @Query("SELECT c FROM Company c WHERE c.name = :name")
  Optional<Company> findByName(@Param("name") String name);

  @Modifying
  @Query("UPDATE Company c SET c.active = false WHERE c.name = :name")
  void deactivateCompany(@Param("name") String name);
}
