package movie_reviews.web.controller;

import lombok.AllArgsConstructor;
import movie_reviews.dto.MovieReviewRequest;
import movie_reviews.dto.MovieReviewResponse;
import movie_reviews.mapper.MovieReviewMapper;
import movie_reviews.service.MovieReviewService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@AllArgsConstructor
@RestController
@RequestMapping("/movie")
public class MovieReviewController {

  private final MovieReviewService movieReviewService;

  private final MovieReviewMapper movieReviewMapper;

  @GetMapping("/{id}")
  public MovieReviewResponse getReviewById(@PathVariable Long id) {
    return movieReviewMapper.toResponse(movieReviewService.getReview(id));
  }

  @GetMapping("/locations")
  public List<String> getAllLocations() {
    return movieReviewService.getAllLocations();
  }

  @GetMapping("/company")
  public List<String> getAllCompany() {
    return movieReviewService.getAllCompany();
  }

  @PostMapping("/new")
  public MovieReviewResponse newReview(@RequestBody MovieReviewRequest request) {
    return movieReviewMapper.toResponse(movieReviewService.createReview(request));
  }

  @PatchMapping("/update/{id}")
  public MovieReviewResponse updateReview(@PathVariable Long id, @RequestBody MovieReviewRequest request) {
    return movieReviewMapper.toResponse(movieReviewService.updateReview(id, request));
  }

}
