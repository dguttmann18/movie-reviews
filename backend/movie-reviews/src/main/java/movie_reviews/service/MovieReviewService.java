package movie_reviews.service;

import movie_reviews.domain.MovieReview;
import movie_reviews.dto.MovieReviewRequest;

import java.util.List;
import java.util.Set;

public interface MovieReviewService {

  public MovieReview createReview(MovieReviewRequest request);

  public MovieReview updateReview(Long id, MovieReviewRequest request);

  public void deleteReview(Long id);

  public MovieReview getReview(Long id);

  public List<MovieReview> getAllReviews();

  public List<MovieReview> getReviewsContaining(String value);

  public List<String> getAllCompany();

  public List<String> getAllLocations();
}
