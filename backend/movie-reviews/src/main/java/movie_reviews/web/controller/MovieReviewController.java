package movie_reviews.web.controller;

import lombok.AllArgsConstructor;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.dto.response.MovieReviewResponse;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.service.CompanyService;
import movie_reviews.service.LocationService;
import movie_reviews.service.MovieReviewService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@AllArgsConstructor
@RestController
@RequestMapping("api/movie")
public class MovieReviewController {

  private final MovieReviewService movieReviewService;

  private final CompanyService companyService;

  private final LocationService locationService;

  private final MovieReviewMapper movieReviewMapper;

  @GetMapping("/{id}")
  public MovieReviewResponse getReviewById(@PathVariable Long id) {
    return movieReviewMapper.toResponse(movieReviewService.getReview(id));
  }

  @DeleteMapping("/{id}")
  public void deleteReview(@PathVariable Long id) {
    movieReviewService.deleteReview(id);
  }

  @GetMapping("/locations")
  public List<String> getAllLocations() {
    return locationService.getAllActiveLocations();
  }

  @GetMapping("/company")
  public List<String> getAllCompany() {
    return companyService.getAllActiveCompany();
  }

  @PostMapping("/new")
  public MovieReviewResponse newReview(@RequestBody MovieReviewRequest request) {
    return movieReviewMapper.toResponse(movieReviewService.createReview(request));
  }

  @PatchMapping("/update/{id}")
  public MovieReviewResponse updateReview(@PathVariable Long id, @RequestBody MovieReviewRequest request) {
    return movieReviewMapper.toResponse(movieReviewService.updateReview(id, request));
  }

  @GetMapping("/all")
  public List<MovieReviewResponse> getAllReviews() {
    return movieReviewMapper.toResponseList(movieReviewService.getAllReviews());
  }

  @GetMapping("all/{value}")
  public List<MovieReviewResponse> getAllReviewsContaining(@PathVariable String value) {
    return movieReviewMapper.toResponseList(movieReviewService.getReviewsContaining(value));
  }

  @GetMapping("all/{orderBy}/{isAscending}")
  public List<MovieReviewResponse> getAllReviewsContainingOrderedBy(@PathVariable String orderBy, @PathVariable boolean isAscending) {
    return movieReviewMapper.toResponseList(movieReviewService.getAllActive(orderBy, isAscending));
  }

}
