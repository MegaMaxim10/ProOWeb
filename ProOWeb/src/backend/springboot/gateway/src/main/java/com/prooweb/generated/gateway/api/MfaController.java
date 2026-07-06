package com.prooweb.generated.gateway.api;

import com.prooweb.generated.identity.infrastructure.persistence.MfaSecretJpaRepository;
import com.prooweb.generated.identity.infrastructure.persistence.entity.MfaSecretEntity;
import com.prooweb.generated.identity.infrastructure.security.TotpUtil;
import io.swagger.v3.oas.annotations.Operation;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth/mfa")
public class MfaController {
  private static final String DEFAULT_ISSUER = "ProOWeb";

  private final MfaSecretJpaRepository mfaSecretRepository;

  public MfaController(MfaSecretJpaRepository mfaSecretRepository) {
    this.mfaSecretRepository = mfaSecretRepository;
  }

  @Operation(summary = "Generate a new TOTP secret for MFA setup")
  @PostMapping("/setup")
  public ResponseEntity<Map<String, Object>> setupMfa(@RequestBody MfaSetupRequest request) {
    String username = request.username();
    if (username == null || username.isBlank()) {
      return ResponseEntity.badRequest().body(Map.of("status", "MISSING_USERNAME", "message", "Username is required."));
    }

    String existingSecret = mfaSecretRepository.findByUsername(username)
      .map(MfaSecretEntity::getSecret)
      .orElse(null);

    String secret;
    if (existingSecret != null) {
      secret = existingSecret;
    } else {
      secret = TotpUtil.generateSecret();
      mfaSecretRepository.save(new MfaSecretEntity(username, secret));
    }

    String provisioningUri = TotpUtil.generateProvisioningUri(username, secret, DEFAULT_ISSUER);

    Map<String, Object> response = new LinkedHashMap<>();
    response.put("status", "SETUP_REQUIRES_VERIFICATION");
    response.put("secret", secret);
    response.put("provisioningUri", provisioningUri);
    response.put("username", username);
    response.put("issuer", DEFAULT_ISSUER);
    return ResponseEntity.ok(response);
  }

  @Operation(summary = "Verify a TOTP code and enable MFA for the user")
  @PostMapping("/verify")
  public ResponseEntity<Map<String, Object>> verifyMfa(@RequestBody MfaVerifyRequest request) {
    String username = request.username();
    String code = request.code();
    if (username == null || username.isBlank() || code == null || code.isBlank()) {
      return ResponseEntity.badRequest().body(Map.of("status", "INVALID_REQUEST", "message", "username and code are required."));
    }

    MfaSecretEntity entity = mfaSecretRepository.findByUsername(username).orElse(null);
    if (entity == null) {
      return ResponseEntity.badRequest().body(Map.of("status", "MFA_NOT_SETUP", "message", "MFA has not been set up for this user."));
    }
    if (entity.isMfaEnabled()) {
      return ResponseEntity.ok(Map.of("status", "MFA_ALREADY_ENABLED", "message", "MFA is already enabled for this user."));
    }
    if (!TotpUtil.verifyCode(entity.getSecret(), code, 1)) {
      return ResponseEntity.status(401).body(Map.of("status", "INVALID_CODE", "message", "Invalid TOTP code."));
    }

    entity.setMfaEnabled(true);
    mfaSecretRepository.save(entity);

    return ResponseEntity.ok(Map.of("status", "MFA_ENABLED", "message", "MFA has been enabled successfully."));
  }

  @Operation(summary = "Check MFA status for a user")
  @GetMapping("/status")
  public ResponseEntity<Map<String, Object>> mfaStatus(@RequestParam String username) {
    if (username == null || username.isBlank()) {
      return ResponseEntity.badRequest().body(Map.of("status", "MISSING_USERNAME", "message", "Username parameter is required."));
    }
    MfaSecretEntity entity = mfaSecretRepository.findByUsername(username).orElse(null);
    Map<String, Object> response = new LinkedHashMap<>();
    response.put("status", "OK");
    response.put("mfaEnabled", entity != null && entity.isMfaEnabled());
    response.put("mfaSetup", entity != null);
    return ResponseEntity.ok(response);
  }

  public record MfaSetupRequest(String username) {}
  public record MfaVerifyRequest(String username, String code) {}
}
