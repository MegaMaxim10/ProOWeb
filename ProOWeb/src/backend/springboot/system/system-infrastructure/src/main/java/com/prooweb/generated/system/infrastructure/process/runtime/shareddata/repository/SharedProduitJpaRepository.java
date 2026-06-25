package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedProduitEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedProduitJpaRepository extends JpaRepository<SharedProduitEntity, Long> {
  Optional<SharedProduitEntity> findTopByOrderByIdDesc();
}
