package com.prooweb.generated.identity.infrastructure.persistence.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "mfa_secrets")
public class MfaSecretEntity {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "username", nullable = false, unique = true, length = 255)
  private String username;

  @Column(name = "secret", nullable = false, length = 512)
  private String secret;

  @Column(name = "mfa_enabled", nullable = false)
  private boolean mfaEnabled;

  public MfaSecretEntity() {}

  public MfaSecretEntity(String username, String secret) {
    this.username = username;
    this.secret = secret;
    this.mfaEnabled = false;
  }

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public String getUsername() { return username; }
  public void setUsername(String username) { this.username = username; }
  public String getSecret() { return secret; }
  public void setSecret(String secret) { this.secret = secret; }
  public boolean isMfaEnabled() { return mfaEnabled; }
  public void setMfaEnabled(boolean mfaEnabled) { this.mfaEnabled = mfaEnabled; }
}
