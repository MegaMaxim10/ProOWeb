package com.prooweb.generated.organization.infrastructure.persistence;

import com.prooweb.generated.organization.infrastructure.persistence.entity.OrganizationUnitEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrganizationUnitJpaRepository extends JpaRepository<OrganizationUnitEntity, Long> {
  Optional<OrganizationUnitEntity> findByCodeIgnoreCase(String code);
}
