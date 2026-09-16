package movie_reviews.service.impl;

import lombok.AllArgsConstructor;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.MovieReviewRequest;
import movie_reviews.exception.MovieReviewNotFoundException;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.repository.MovieReviewRepository;
import movie_reviews.service.MovieReviewService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@AllArgsConstructor
public class MovieReviewServiceImpl implements MovieReviewService {

  private final MovieReviewRepository movieReviewRepository;
  private final MovieReviewMapper movieReviewMapper;

  @Override
  public MovieReview getReview(Long id) {
    return movieReviewRepository.findById(id)
      .orElseThrow(() ->
        new MovieReviewNotFoundException("Movie review with id '" + id + "' does not exist."));
  }

  @Override
  public List<MovieReview> getAllReviews() {
    return movieReviewRepository.findAll();
  }

  @Override
  @Transactional
  public MovieReview createReview(MovieReviewRequest request) {
    return movieReviewRepository.save(movieReviewMapper.toEntity(request));
  }

  @Override
  @Transactional
  public MovieReview updateReview(Long id, MovieReviewRequest request) {
    MovieReview existingReview = getReview(id);
    movieReviewMapper.updateEntityFromRequest(existingReview, request);
    return movieReviewRepository.save(existingReview);
  }

  @Override
  public void deleteReview(Long id) {
    movieReviewRepository.deactivateReview(id);
  }

  @Override
  public List<MovieReview> getReviewsContaining(String value) {
    return movieReviewRepository.getAllContaining(value);
  }

  @Override
  public List<String> getAllCompany() {
    return movieReviewRepository.getAllCompany();
  }

  @Override
  public List<String> getAllLocations() {
    return movieReviewRepository.getAllLocations();
  }
}
