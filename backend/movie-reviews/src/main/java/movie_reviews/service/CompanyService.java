package movie_reviews.service;

import movie_reviews.domain.Company;

import java.util.List;

public interface CompanyService {

  public List<String> getAllActiveCompany();

  void deleteCompany(String name);

}
