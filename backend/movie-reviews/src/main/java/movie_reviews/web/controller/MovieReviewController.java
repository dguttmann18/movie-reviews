package movie_reviews.web.controller;

import lombok.AllArgsConstructor;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.dto.response.MovieReviewResponse;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.service.CompanyService;
import movie_reviews.service.LocationService;
import movie_reviews.service.MovieReviewService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@AllArgsConstructor
@RestController
@RequestMapping("api/movie")
public class MovieReviewController {

  private final MovieReviewService movieReviewService;

  private final CompanyService companyService;

  private final LocationService locationService;

  private final MovieReviewMapper movieReviewMapper;

  private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
    "title",
    "yearOfRelease",
    "rating",
    "company.name",
    "location.name"
  );

  private Pageable validateSort(Pageable pageable) {
    for (Sort.Order order : pageable.getSort()) {
      if (!ALLOWED_SORT_FIELDS.contains(order.getProperty())) {
        throw new IllegalArgumentException(
          "Sorting by '" + order.getProperty() + "' is not allowed."
        );
      }
    }

    return pageable;
  }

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
  public Page<MovieReviewResponse> getAllReviews(
    @PageableDefault(
      size = 10,
      sort = "dateOfViewing",
      direction = Sort.Direction.DESC
    ) Pageable pageable) {
      validateSort(pageable);

      return movieReviewService.getAllReviews(pageable)
        .map(movieReviewMapper::toResponse);
  }

  @GetMapping("/all/active")
  public Page<MovieReviewResponse> getAllActiveReviews(
    @PageableDefault(
      size = 10,
      sort = "dateOfViewing",
      direction = Sort.Direction.DESC
    ) Pageable pageable) {
    validateSort(pageable);

    return movieReviewService.getAllActive(pageable)
      .map(movieReviewMapper::toResponse);
  }

  @GetMapping("/search")
  public Page<MovieReviewResponse> getReviewsContaining(
    @RequestParam(defaultValue = "") String value,
    @PageableDefault(
      size = 10,
      sort = "dateOfViewing",
      direction = Sort.Direction.DESC
    ) Pageable pageable) {
    validateSort(pageable);

    return movieReviewService.getReviewsContaining(value, pageable)
     .map(movieReviewMapper::toResponse);
  }

}
