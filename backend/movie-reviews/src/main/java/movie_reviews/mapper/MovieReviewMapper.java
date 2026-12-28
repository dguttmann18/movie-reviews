package movie_reviews.mapper;

import lombok.AllArgsConstructor;
import movie_reviews.domain.Company;
import movie_reviews.domain.Location;
import movie_reviews.domain.MovieReview;
import movie_reviews.dto.request.MovieReviewRequest;
import movie_reviews.dto.response.MovieReviewResponse;
import movie_reviews.repository.CompanyRepository;
import movie_reviews.repository.LocationRepository;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
@AllArgsConstructor
public class MovieReviewMapper {

  private final CompanyRepository companyRepository;

  private final LocationRepository locationRepository;

  public MovieReview toEntity(MovieReviewRequest request) {
    MovieReview review = new MovieReview();
    applyRequest(review, request);
    return review;
  }

  public void updateEntityFromRequest(MovieReview existingReview, MovieReviewRequest request) {
    applyRequest(existingReview, request);
  }

  public MovieReviewResponse toResponse(MovieReview review) {
    MovieReviewResponse response = new MovieReviewResponse();
    response.setId(review.getId());
    response.setTitle(review.getTitle());
    response.setYearOfRelease(review.getYearOfRelease());
    response.setDateOfViewing(review.getDateOfViewing());
    response.setRating(review.getRating());
    response.setLocation(review.getLocation() != null ? review.getLocation().getName() : null);
    response.setCompany(review.getCompany().stream()
            .map(Company::getName)
            .collect(Collectors.toList()));
    response.setReview(review.getReview());
    response.setCategory(review.getCategory());
    return response;
  }

  public List<MovieReviewResponse> toResponseList(List<MovieReview> reviews) {
    List<MovieReviewResponse> responses = new ArrayList<>();

    for (MovieReview review : reviews) {
      responses.add(toResponse(review));
    }

    return responses;
  }

  private void applyRequest(MovieReview review, MovieReviewRequest request) {
    review.setTitle(request.getTitle());
    review.setYearOfRelease(request.getYearOfRelease());
    review.setDateOfViewing(request.getDateOfViewing());
    review.setRating(request.getRating());
    review.setLocation(resolveLocation(request.getLocation()));
    review.setCompany(resolveCompanies(request.getCompany()));
    review.setReview(request.getReview());
    if (request.getCategory() != null)
      review.setCategory(request.getCategory());
  }

  private Location resolveLocation(String name) {
    if (name == null || name.isBlank()) {
      return null;
    }
    return locationRepository.findByName(name)
            .orElseGet(() -> locationRepository.save(newLocation(name)));
  }

  private Set<Company> resolveCompanies(String[] names) {
    if (names == null) {
      return new HashSet<>();
    }
    return Arrays.stream(names)
            .filter(name -> name != null && !name.isBlank())
            .map(this::resolveCompany)
            .collect(Collectors.toSet());
  }

  private Company resolveCompany(String name) {
    return companyRepository.findByName(name)
            .orElseGet(() -> companyRepository.save(newCompany(name)));
  }

  private Location newLocation(String name) {
    Location location = new Location();
    location.setName(name);
    return location;
  }

  private Company newCompany(String name) {
    Company company = new Company();
    company.setName(name);
    return company;
  }
}
