package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedCommandeEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedCommandeJpaRepository extends JpaRepository<SharedCommandeEntity, Long> {
  Optional<SharedCommandeEntity> findTopByOrderByIdDesc();
}
