package movie_reviews.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MovieReviewRequest {

  private String title;

  private String yearOfRelease;

  private LocalDate dateOfViewing;

  private double rating;

  private String location;

  private String[] company;

  private String review;

}
