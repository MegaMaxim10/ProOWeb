package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedStockEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedStockJpaRepository extends JpaRepository<SharedStockEntity, Long> {
  Optional<SharedStockEntity> findTopByOrderByIdDesc();
}
