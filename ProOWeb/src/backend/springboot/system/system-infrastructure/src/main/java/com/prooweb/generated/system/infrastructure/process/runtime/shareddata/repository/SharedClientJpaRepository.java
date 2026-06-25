package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedClientEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedClientJpaRepository extends JpaRepository<SharedClientEntity, Long> {
  Optional<SharedClientEntity> findTopByOrderByIdDesc();
}
