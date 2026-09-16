package movie_reviews.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class MovieReviewRequest {

  private String title;

  private String year;

  private LocalDate dateOfViewing;

  private double rating;

  private String location;

  private String[] company;

  private String review;

}
