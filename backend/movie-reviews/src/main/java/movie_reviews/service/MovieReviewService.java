package movie_reviews.service;

import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.dto.response.MovieReviewResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface MovieReviewService {

  MovieReviewResponse createReview(MovieReviewRequest request);

  MovieReviewResponse updateReview(Long id, MovieReviewRequest request);

  void deleteReview(Long id);

  MovieReviewResponse getReview(Long id);

  Page<MovieReviewResponse> getAllActive(Pageable pageable);

  Page<MovieReviewResponse> getReviewsContaining(String value, Pageable pageable);

}
