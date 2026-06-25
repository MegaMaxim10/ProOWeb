package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedReclamationEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedReclamationJpaRepository extends JpaRepository<SharedReclamationEntity, Long> {
  Optional<SharedReclamationEntity> findTopByOrderByIdDesc();
}
