package com.prooweb.generated.identity.infrastructure.persistence;

import com.prooweb.generated.identity.infrastructure.persistence.entity.MfaSecretEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MfaSecretJpaRepository extends JpaRepository<MfaSecretEntity, Long> {
  Optional<MfaSecretEntity> findByUsername(String username);
  boolean existsByUsername(String username);
}
