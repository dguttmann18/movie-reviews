package movie_reviews.exception;

public class MovieReviewNotFoundException extends RuntimeException {

  public MovieReviewNotFoundException(String message) {
    super(message);
  }
}
