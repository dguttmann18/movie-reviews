package movie_reviews.service.impl;

import lombok.AllArgsConstructor;
import movie_reviews.domain.Company;
import movie_reviews.repository.CompanyRepository;
import movie_reviews.service.CompanyService;
import org.springframework.stereotype.Service;

import java.util.List;

@AllArgsConstructor
@Service
public class CompanyServiceImpl implements CompanyService {

  private final CompanyRepository repository;

  @Override
  public List<String> getAllActiveCompany() {
    return repository.getAllActiveCompany();
  }

  @Override
  public void deleteCompany(String name) {
    repository.deactivateCompany(name);
  }
}
