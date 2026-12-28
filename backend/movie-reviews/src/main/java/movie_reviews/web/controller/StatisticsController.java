package movie_reviews.web.controller;

import lombok.RequiredArgsConstructor;
import movie_reviews.dto.response.StatsResponse;
import movie_reviews.service.StatisticsService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("api/stats")
public class StatisticsController {

  private final StatisticsService statisticsService;

  @GetMapping
  public StatsResponse getStats(
    @RequestParam(required = false)
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    LocalDate from,

    @RequestParam(required = false)
    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    LocalDate to
  ) {
    return statisticsService.getStats(from, to);
  }

  @GetMapping("/years")
  public List<Integer> getYears() {
    return statisticsService.getYears();
  }

}
