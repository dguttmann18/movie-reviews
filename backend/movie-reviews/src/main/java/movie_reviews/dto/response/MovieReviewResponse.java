package movie_reviews.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import movie_reviews.domain.Category;

import java.time.LocalDate;
import java.util.List;

@Data
public class MovieReviewResponse {

  private Long id;

  private String title;

  private String yearOfRelease;

  private LocalDate dateOfViewing;

  private double rating;

  private Category category;

  private String location;

  private List<String> company;

  private String review;

}
