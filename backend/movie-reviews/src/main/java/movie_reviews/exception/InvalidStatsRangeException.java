package movie_reviews.exception;

import java.time.LocalDate;

public class InvalidStatsRangeException extends RuntimeException {

  public InvalidStatsRangeException(LocalDate from, LocalDate to) {
    super("The 'from' date (" + from + ") must not be after the 'to' date (" + to + ").");
  }
}
