package movie_reviews.service;

import movie_reviews.dto.response.StatsResponse;

import java.time.LocalDate;
import java.util.List;

public interface StatisticsService {

  StatsResponse getStats(LocalDate from, LocalDate to);

  List<Integer> getYears();

}
