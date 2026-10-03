package movie_reviews.dto.response;

import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
public class MovieReviewResponse {

  private Long movieReviewId;

  private String title;

  private String year;

  private LocalDate dateOfViewing;

  private double rating;

  private String location;

  private List<String> company;

  private String review;

}
