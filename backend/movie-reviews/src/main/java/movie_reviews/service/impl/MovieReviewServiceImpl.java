package movie_reviews.service.impl;

import lombok.AllArgsConstructor;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.exception.MovieReviewNotFoundException;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.repository.MovieReviewRepository;
import movie_reviews.service.MovieReviewService;
import org.springframework.data.domain.Sort;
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
    return movieReviewRepository.findByIdWithCompany(id)
      .orElseThrow(() ->
        new MovieReviewNotFoundException("Movie review with id '" + id + "' does not exist."));
  }

  @Override
  public List<MovieReview> getAllReviews() {
    return movieReviewRepository.findAllWithCompany();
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
  public List<MovieReview> getReviewsContaining(String value) {
    return movieReviewRepository.getAllContaining(value);
  }

  @Override
  public List<MovieReview> getAllActive(String orderBy, boolean isAscending) {
    if (orderBy.equals("location") || orderBy.equals("company")) orderBy += ".name";


    return isAscending
      ? movieReviewRepository.findAllByActiveTrue(Sort.by(orderBy).ascending())
      : movieReviewRepository.findAllByActiveTrue(Sort.by(orderBy).descending());

  }
}
