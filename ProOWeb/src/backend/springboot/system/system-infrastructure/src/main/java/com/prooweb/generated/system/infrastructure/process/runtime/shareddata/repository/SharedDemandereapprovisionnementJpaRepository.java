package com.prooweb.generated.system.infrastructure.process.runtime.shareddata.repository;

import com.prooweb.generated.system.infrastructure.process.runtime.shareddata.model.SharedDemandereapprovisionnementEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharedDemandereapprovisionnementJpaRepository extends JpaRepository<SharedDemandereapprovisionnementEntity, Long> {
  Optional<SharedDemandereapprovisionnementEntity> findTopByOrderByIdDesc();
}
