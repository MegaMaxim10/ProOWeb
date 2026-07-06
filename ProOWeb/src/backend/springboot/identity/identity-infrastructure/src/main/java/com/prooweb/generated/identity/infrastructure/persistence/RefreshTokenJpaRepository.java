package com.prooweb.generated.identity.infrastructure.persistence;

import com.prooweb.generated.identity.infrastructure.persistence.entity.RefreshTokenEntity;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RefreshTokenJpaRepository extends JpaRepository<RefreshTokenEntity, Long> {
  Optional<RefreshTokenEntity> findByTokenValue(String tokenValue);

  void deleteByUsername(String username);
}
