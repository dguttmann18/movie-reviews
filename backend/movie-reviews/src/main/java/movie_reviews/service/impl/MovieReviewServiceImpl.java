package movie_reviews.service.impl;

import lombok.RequiredArgsConstructor;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.dto.response.MovieReviewResponse;
import movie_reviews.exception.MovieReviewNotFoundException;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.repository.MovieReviewRepository;
import movie_reviews.repository.specification.MovieReviewSpecification;
import movie_reviews.service.MovieReviewService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MovieReviewServiceImpl implements MovieReviewService {

  private final MovieReviewRepository movieReviewRepository;

  private final MovieReviewMapper movieReviewMapper;

  @Override
  @Transactional
  public MovieReviewResponse createReview(MovieReviewRequest request) {
    MovieReview saved = movieReviewRepository.save(movieReviewMapper.toEntity(request));
    return movieReviewMapper.toResponse(saved);
  }

  @Override
  @Transactional
  public MovieReviewResponse updateReview(Long id, MovieReviewRequest request) {
    MovieReview existingReview = findReview(id);
    movieReviewMapper.updateEntityFromRequest(existingReview, request);
    return movieReviewMapper.toResponse(movieReviewRepository.save(existingReview));
  }

  @Override
  @Transactional
  public void deleteReview(Long id) {
    if (movieReviewRepository.deactivateReview(id) == 0) {
     throw new MovieReviewNotFoundException("Movie review with id '" + id + "' does not exist.");
    }
  }

  @Override
  public MovieReviewResponse getReview(Long id) {
    return movieReviewMapper.toResponse(findReview(id));
  }

  @Override
  public Page<MovieReviewResponse> getAllActive(Pageable pageable) {
    return movieReviewRepository.findByActiveTrue(withTieBreaker(pageable))
            .map(movieReviewMapper::toResponse);
  }

  @Override
  public Page<MovieReviewResponse> getReviewsContaining(String value, Pageable pageable) {
    if (value == null || value.isBlank()) {
      return getAllActive(pageable);
    }

    Specification<MovieReview> specification = MovieReviewSpecification.isActive()
            .and(MovieReviewSpecification.matches(value));

    return movieReviewRepository.findAll(specification, withTieBreaker(pageable))
            .map(movieReviewMapper::toResponse);
  }

  private MovieReview findReview(Long id) {
    return movieReviewRepository.findWithCompanyById(id)
            .orElseThrow(() -> new MovieReviewNotFoundException(
                    "Movie review with id '" + id + "' does not exist."));
  }

  private static Pageable withTieBreaker(Pageable pageable) {
    if (pageable.isUnpaged()) {
      return pageable;
    }
    return PageRequest.of(
            pageable.getPageNumber(),
            pageable.getPageSize(),
            pageable.getSort().and(Sort.by("id")));
  }
}
