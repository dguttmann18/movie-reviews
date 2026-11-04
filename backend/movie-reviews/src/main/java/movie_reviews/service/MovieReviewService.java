package movie_reviews.service;

import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;

import java.util.List;

public interface MovieReviewService {

  public MovieReview createReview(MovieReviewRequest request);

  public MovieReview updateReview(Long id, MovieReviewRequest request);

  public void deleteReview(Long id);

  public MovieReview getReview(Long id);

  public List<MovieReview> getAllReviews();

  public List<MovieReview> getReviewsContaining(String value);

  public List<MovieReview> getAllActive(String orderBy, boolean isAscending);

}
