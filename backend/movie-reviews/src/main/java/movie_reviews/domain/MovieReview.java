package movie_reviews.domain;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@EqualsAndHashCode(callSuper = true)
@Entity
@Data
@Table(name = "movie_reviews")
public class MovieReview extends BaseEntity {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "movie_review_id")
  private Long movieReviewId;

  private String title;

  private String year;

  @Column(name = "date_of_viewing")
  private LocalDate dateOfViewing;

  private double rating;

  @ManyToMany()
  @JoinTable(
    name = "review_company",
    joinColumns = @JoinColumn(name = "review_id"),
    inverseJoinColumns = @JoinColumn(name = "company_id")
  )
  private Set<Company> company = new HashSet<>();

  @ManyToOne(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
  @JoinColumn(name = "location_id")
  private Location location;

  @Column(columnDefinition = "TEXT")
  private String review;
}
