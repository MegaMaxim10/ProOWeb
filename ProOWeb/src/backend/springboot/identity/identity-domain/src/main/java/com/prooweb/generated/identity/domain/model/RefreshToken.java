package com.prooweb.generated.identity.domain.model;

import java.time.Instant;

public record RefreshToken(
  String id,
  String username,
  String tokenValue,
  Instant expiresAt,
  boolean revoked
) {
  public boolean isValid() {
    return !revoked && expiresAt != null && expiresAt.isAfter(Instant.now());
  }
}
