package movie_reviews.web;

import lombok.extern.slf4j.Slf4j;
import movie_reviews.exception.InvalidSortException;
import movie_reviews.exception.InvalidStatsRangeException;
import movie_reviews.exception.MovieReviewNotFoundException;
import org.springframework.data.core.PropertyReferenceException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

  @ExceptionHandler(MovieReviewNotFoundException.class)
  public ProblemDetail handleNotFound(MovieReviewNotFoundException ex) {
    return problem(HttpStatus.NOT_FOUND, "Movie review not found", ex.getMessage());
  }

  @ExceptionHandler(InvalidSortException.class)
  public ProblemDetail handleInvalidSort(InvalidSortException ex) {
    return problem(HttpStatus.BAD_REQUEST, "Invalid sort", ex.getMessage());
  }

  @ExceptionHandler(PropertyReferenceException.class)
  public ProblemDetail handleUnknownProperty(PropertyReferenceException ex) {
    return problem(HttpStatus.BAD_REQUEST, "Invalid sort",
            "Unknown property '" + ex.getPropertyName() + "'.");
  }

  @ExceptionHandler(InvalidStatsRangeException.class)
  public ProblemDetail handleInvalidStatsRange(InvalidStatsRangeException ex) {
    return problem(HttpStatus.BAD_REQUEST, "Invalid date range", ex.getMessage());
  }

  @ExceptionHandler(Exception.class)
  public ProblemDetail handleUnexpected(Exception ex) {
    log.error("Unexpected error", ex);
    return problem(HttpStatus.INTERNAL_SERVER_ERROR, "Internal server error",
            "An unexpected error occurred.");
  }

  private static ProblemDetail problem(HttpStatus status, String title, String detail) {
    ProblemDetail problem = ProblemDetail.forStatusAndDetail(status, detail);
    problem.setTitle(title);
    return problem;
  }
}
