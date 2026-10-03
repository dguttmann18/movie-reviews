package movie_reviews.service.impl;

import lombok.AllArgsConstructor;
import movie_reviews.domain.Location;
import movie_reviews.repository.LocationRepository;
import movie_reviews.service.LocationService;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor
@Service
public class LocationServiceImpl implements LocationService {

  private final LocationRepository repository;

  @Override
  public List<String> getAllActiveLocations() {
    return repository.getAllActiveLocations();
  }

  @Override
  public void deleteLocation(String name) {
    repository.deactivateLocation(name);
  }
}
