package movie_reviews.domain;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@EqualsAndHashCode(callSuper = true)
@Entity
@Data
@Table(name = "movie_reviews")
public class MovieReview extends BaseEntity {

  private String title;

  @Column(name = "year_of_release")
  private String yearOfRelease;

  @Column(name = "date_of_viewing")
  private LocalDate dateOfViewing;

  private double rating;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, columnDefinition = "varchar(16) default 'MOVIE'")
  private Category category = Category.MOVIE;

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
