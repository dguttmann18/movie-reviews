package movie_reviews.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import movie_reviews.domain.Category;

import java.time.LocalDate;

@Data
public class MovieReviewRequest {

  private String title;

  private String yearOfRelease;

  private LocalDate dateOfViewing;

  private double rating;

  private Category category;

  private String location;

  private String[] company;

  private String review;

}
