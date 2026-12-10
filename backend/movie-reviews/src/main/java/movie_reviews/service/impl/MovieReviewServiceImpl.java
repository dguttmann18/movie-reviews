package movie_reviews.service.impl;

import lombok.AllArgsConstructor;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.exception.MovieReviewNotFoundException;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.repository.MovieReviewRepository;
import movie_reviews.repository.specification.MovieReviewSpecification;
import movie_reviews.service.MovieReviewService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
public class MovieReviewServiceImpl implements MovieReviewService {

  private final MovieReviewRepository movieReviewRepository;

  private final MovieReviewMapper movieReviewMapper;

  @Override
  public MovieReview getReview(Long id) {
    return movieReviewRepository.findWithCompanyById(id)
      .orElseThrow(() ->
        new MovieReviewNotFoundException("Movie review with id '" + id + "' does not exist."));
  }

  @Override
  public Page<MovieReview> getAllReviews(Pageable pageable) {
    return movieReviewRepository.findAll(pageable);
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
  @Transactional
  public void deleteReview(Long id) {
    movieReviewRepository.deactivateReview(id);
  }

  @Override
  public Page<MovieReview> getReviewsContaining(String value, Pageable pageable) {
    Specification<MovieReview> specification =
      MovieReviewSpecification.isActive()
        .and(MovieReviewSpecification.containsText(value));

    return movieReviewRepository.findAll(
      specification,
      pageable
    );
  }

  @Override
  public Page<MovieReview> getAllActive(Pageable pageable) {
    Specification<MovieReview> specification =
      MovieReviewSpecification.isActive();

    return movieReviewRepository.findAll(
      specification,
      pageable
    );
  }

}
