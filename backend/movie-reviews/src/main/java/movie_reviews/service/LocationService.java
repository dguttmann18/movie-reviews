package movie_reviews.service;

import java.util.List;

public interface LocationService {

  List<String> getAllActiveLocations();

  void deleteLocation(String name);

}
