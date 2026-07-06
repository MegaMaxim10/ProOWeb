package com.prooweb.generated.identity.infrastructure.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.auth.jwt")
public class JwtProperties {
  private String secret = "CHANGE_ME_PROOWEB_JWT_SECRET_2026_MIN_256_BITS";
  private long accessTokenExpirationSeconds = 900;
  private long refreshTokenExpirationSeconds = 604800;
  private String issuer = "prooweb";

  public String getSecret() {
    return secret;
  }

  public void setSecret(String secret) {
    this.secret = secret;
  }

  public long getAccessTokenExpirationSeconds() {
    return accessTokenExpirationSeconds;
  }

  public void setAccessTokenExpirationSeconds(long accessTokenExpirationSeconds) {
    this.accessTokenExpirationSeconds = accessTokenExpirationSeconds;
  }

  public long getRefreshTokenExpirationSeconds() {
    return refreshTokenExpirationSeconds;
  }

  public void setRefreshTokenExpirationSeconds(long refreshTokenExpirationSeconds) {
    this.refreshTokenExpirationSeconds = refreshTokenExpirationSeconds;
  }

  public String getIssuer() {
    return issuer;
  }

  public void setIssuer(String issuer) {
    this.issuer = issuer;
  }
}
