package movie_reviews.service;

import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface MovieReviewService {

  MovieReview createReview(MovieReviewRequest request);

  MovieReview updateReview(Long id, MovieReviewRequest request);

  void deleteReview(Long id);

  MovieReview getReview(Long id);

  Page<MovieReview> getAllReviews(Pageable pageable);

  Page<MovieReview> getReviewsContaining(String value, Pageable pageable);

  Page<MovieReview> getAllActive(Pageable pageable);

}
