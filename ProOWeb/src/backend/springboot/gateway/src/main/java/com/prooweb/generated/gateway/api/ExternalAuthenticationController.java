package com.prooweb.generated.gateway.api;

import com.prooweb.generated.identity.application.port.in.AuthenticateExternalIdentityUseCase;
import com.prooweb.generated.identity.application.port.in.ObserveUserSessionUseCase;
import com.prooweb.generated.identity.domain.model.ExternalAuthenticationResult;
import com.prooweb.generated.identity.domain.model.UserSessionObservation;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.servlet.http.HttpServletRequest;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth/external")
public class ExternalAuthenticationController {
  private final AuthenticateExternalIdentityUseCase authenticateExternalIdentityUseCase;
  private final ObserveUserSessionUseCase observeUserSessionUseCase;

  public ExternalAuthenticationController(
    AuthenticateExternalIdentityUseCase authenticateExternalIdentityUseCase,
    ObserveUserSessionUseCase observeUserSessionUseCase
  ) {
    this.authenticateExternalIdentityUseCase = authenticateExternalIdentityUseCase;
    this.observeUserSessionUseCase = observeUserSessionUseCase;
  }

  @Operation(summary = "Authenticate with external IAM provider using OIDC ID token")
  @PostMapping("/oidc/login")
  public Map<String, Object> oidcLogin(@RequestBody ExternalOidcLoginPayload payload, HttpServletRequest request) {
    ExternalAuthenticationResult result = authenticateExternalIdentityUseCase.authenticateWithIdToken(
      payload.providerId(), payload.idToken()
    );

    Map<String, Object> responsePayload = toPayload(result);
    if ("AUTHENTICATED".equalsIgnoreCase(result.status()) && result.accessToken() != null && !result.accessToken().isBlank()) {
      UserSessionObservation sessionObservation = observeUserSessionUseCase.observeAuthenticatedSession(
        result.username(),
        result.accessToken(),
        request.getHeader("X-Device-Fingerprint"),
        request.getRemoteAddr(),
        request.getHeader("User-Agent")
      );
      responsePayload.put("sessionId", sessionObservation.sessionId());
      responsePayload.put("suspiciousSession", sessionObservation.suspicious());
      responsePayload.put("suspiciousReason", sessionObservation.suspiciousReason() == null ? "" : sessionObservation.suspiciousReason());
    }
    return responsePayload;
  }

  private Map<String, Object> toPayload(ExternalAuthenticationResult result) {
    Map<String, Object> payload = new LinkedHashMap<>();
    payload.put("status", result.status());
    payload.put("message", result.message());
    payload.put("accessToken", result.accessToken() == null ? "" : result.accessToken());
    payload.put("providerId", result.providerId() == null ? "" : result.providerId());
    payload.put("username", result.username() == null ? "" : result.username());
    payload.put("email", result.email() == null ? "" : result.email());
    return payload;
  }

  public record ExternalOidcLoginPayload(String providerId, String idToken) {}
}
