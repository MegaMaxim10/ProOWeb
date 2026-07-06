package com.prooweb.generated.gateway.api;

import com.prooweb.generated.identity.application.port.in.CreateIdentityRoleUseCase;
import com.prooweb.generated.identity.application.port.in.CreateIdentityUserUseCase;
import com.prooweb.generated.identity.application.port.in.RunAuthenticationFlowUseCase;
import com.prooweb.generated.identity.domain.model.AuthenticationFlowResult;
import com.prooweb.generated.identity.domain.model.CreateRoleCommand;
import com.prooweb.generated.identity.domain.model.CreateUserCommand;
import com.prooweb.generated.identity.domain.model.RefreshToken;
import com.prooweb.generated.identity.domain.model.UserAccount;
import com.prooweb.generated.identity.domain.port.out.RefreshTokenRepositoryPort;
import com.prooweb.generated.identity.domain.port.out.TokenGenerationPort;
import com.prooweb.generated.identity.application.port.in.ObserveUserSessionUseCase;
import com.prooweb.generated.identity.domain.model.UserSessionObservation;
import jakarta.servlet.http.HttpServletRequest;
import io.swagger.v3.oas.annotations.Operation;
import java.security.Principal;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class AuthenticationFlowController {
  private final RunAuthenticationFlowUseCase runAuthenticationFlowUseCase;
  private final CreateIdentityRoleUseCase createIdentityRoleUseCase;
  private final CreateIdentityUserUseCase createIdentityUserUseCase;
  private final ObserveUserSessionUseCase observeUserSessionUseCase;
  private final RefreshTokenRepositoryPort refreshTokenRepositoryPort;
  private final TokenGenerationPort tokenGenerationPort;

  public AuthenticationFlowController(
    RunAuthenticationFlowUseCase runAuthenticationFlowUseCase,
    CreateIdentityRoleUseCase createIdentityRoleUseCase,
    CreateIdentityUserUseCase createIdentityUserUseCase,
    ObserveUserSessionUseCase observeUserSessionUseCase,
    RefreshTokenRepositoryPort refreshTokenRepositoryPort,
    TokenGenerationPort tokenGenerationPort
  ) {
    this.runAuthenticationFlowUseCase = runAuthenticationFlowUseCase;
    this.createIdentityRoleUseCase = createIdentityRoleUseCase;
    this.createIdentityUserUseCase = createIdentityUserUseCase;
    this.observeUserSessionUseCase = observeUserSessionUseCase;
    this.refreshTokenRepositoryPort = refreshTokenRepositoryPort;
    this.tokenGenerationPort = tokenGenerationPort;
  }

  @Operation(summary = "Create an account in inactive state")
  @PostMapping("/auth/register")
  public Map<String, Object> register(@RequestBody RegisterPayload payload) {
    return toPayload(runAuthenticationFlowUseCase.registerAccount(
      payload.displayName(),
      payload.email(),
      payload.username(),
      payload.password()
    ));
  }

  @Operation(summary = "Create an active business account with EMPLOYEE or MANAGER role")
  @PostMapping("/auth/business-users")
  public Map<String, Object> createBusinessUser(@RequestBody BusinessUserPayload payload) {
    String roleCode = normalizeBusinessRole(payload.roleCode());
    ensureBusinessRole(roleCode);

    UserAccount createdUser = createIdentityUserUseCase.createUser(
      new CreateUserCommand(
        payload.displayName(),
        payload.email(),
        payload.username(),
        payload.password(),
        true,
        List.of(roleCode)
      )
    );

    return Map.of(
      "user", toBusinessUserPayload(createdUser),
      "roleCode", roleCode,
      "message", "Business user created"
    );
  }

  @Operation(summary = "Activate account using activation token")
  @PostMapping("/auth/activate")
  public Map<String, Object> activate(@RequestBody ActivatePayload payload) {
    return toPayload(runAuthenticationFlowUseCase.activateAccount(payload.activationToken()));
  }

  @Operation(summary = "Login with password and optional MFA code")
  @PostMapping("/auth/login")
  public Map<String, Object> login(@RequestBody LoginPayload payload, HttpServletRequest request) {
    AuthenticationFlowResult result = runAuthenticationFlowUseCase.login(payload.username(), payload.password(), payload.mfaCode());
    Map<String, Object> responsePayload = toPayload(result);
    if (isAuthenticated(result)) {
      UserSessionObservation sessionObservation = observeUserSessionUseCase.observeAuthenticatedSession(
        payload.username(),
        result.accessToken(),
        request.getHeader("X-Device-Fingerprint"),
        request.getRemoteAddr(),
        request.getHeader("User-Agent")
      );
      appendSessionObservation(responsePayload, sessionObservation);
    }
    return responsePayload;
  }

  @Operation(summary = "Request password reset token")
  @PostMapping("/auth/password-reset/request")
  public Map<String, Object> requestPasswordReset(@RequestBody PasswordResetRequestPayload payload) {
    return toPayload(runAuthenticationFlowUseCase.requestPasswordReset(payload.principal()));
  }

  @Operation(summary = "Confirm password reset")
  @PostMapping("/auth/password-reset/confirm")
  public Map<String, Object> confirmPasswordReset(@RequestBody PasswordResetConfirmPayload payload) {
    return toPayload(runAuthenticationFlowUseCase.confirmPasswordReset(payload.resetToken(), payload.newPassword()));
  }

  @Operation(summary = "Configure OTP MFA for current user")
  @PostMapping("/account/mfa/otp/setup")
  public Map<String, Object> setupOtpMfa(Principal principal) {
    return toPayload(runAuthenticationFlowUseCase.configureOtpMfa(principal.getName()));
  }

  @Operation(summary = "Configure TOTP MFA for current user")
  @PostMapping("/account/mfa/totp/setup")
  public Map<String, Object> setupTotpMfa(Principal principal) {
    return toPayload(runAuthenticationFlowUseCase.configureTotpMfa(principal.getName()));
  }

  @Operation(summary = "Refresh access token using a valid refresh token")
  @PostMapping("/auth/refresh")
  public Map<String, Object> refresh(@RequestBody RefreshPayload payload) {
    Map<String, Object> result = new LinkedHashMap<>();
    String rawToken = payload.refreshToken();
    if (rawToken == null || rawToken.isBlank()) {
      result.put("status", "INVALID_REQUEST");
      result.put("message", "refreshToken is required.");
      return result;
    }

    RefreshToken stored = refreshTokenRepositoryPort.findByTokenValue(rawToken).orElse(null);
    if (stored == null || !stored.isValid()) {
      result.put("status", "INVALID_REFRESH_TOKEN");
      result.put("message", "Refresh token is invalid or expired.");
      return result;
    }

    refreshTokenRepositoryPort.revokeByUsername(stored.username());

    String newAccessToken = tokenGenerationPort.generateAccessToken(stored.username(), List.of(), List.of());
    String newRefreshTokenValue = tokenGenerationPort.generateRefreshToken(stored.username());
    RefreshToken newRefreshToken = new RefreshToken(null, stored.username(), newRefreshTokenValue,
      Instant.now().plusSeconds(604800), false);
    refreshTokenRepositoryPort.save(newRefreshToken);

    result.put("status", "TOKEN_REFRESHED");
    result.put("message", "Access token refreshed successfully.");
    result.put("accessToken", newAccessToken);
    result.put("refreshToken", newRefreshTokenValue);
    return result;
  }

  private Map<String, Object> toPayload(AuthenticationFlowResult result) {
    Map<String, Object> payload = new LinkedHashMap<>();
    payload.put("status", result.status());
    payload.put("message", result.message());
    payload.put("accessToken", result.accessToken() == null ? "" : result.accessToken());
    payload.put("refreshToken", result.refreshToken() == null ? "" : result.refreshToken());
    payload.put("mfaMode", result.mfaMode() == null ? "" : result.mfaMode());
    payload.put("activationToken", result.activationToken() == null ? "" : result.activationToken());
    payload.put("passwordResetToken", result.passwordResetToken() == null ? "" : result.passwordResetToken());
    payload.put("otpCode", result.otpCode() == null ? "" : result.otpCode());
    payload.put("totpSecret", result.totpSecret() == null ? "" : result.totpSecret());
    return payload;
  }

  private void ensureBusinessRole(String roleCode) {
    try {
      createIdentityRoleUseCase.createRole(
        new CreateRoleCommand(roleCode, businessRoleDescription(roleCode), true, List.of())
      );
    } catch (IllegalArgumentException cause) {
      if (!String.valueOf(cause.getMessage()).startsWith("Role already exists:")) {
        throw cause;
      }
    }
  }

  private static String normalizeBusinessRole(String rawRoleCode) {
    String normalized = rawRoleCode == null ? "" : rawRoleCode.trim().toUpperCase();
    if ("EMPLOYEE".equals(normalized) || "MANAGER".equals(normalized)) {
      return normalized;
    }
    throw new IllegalArgumentException("Only EMPLOYEE and MANAGER business roles can be self-created.");
  }

  private static String businessRoleDescription(String roleCode) {
    if ("MANAGER".equals(roleCode)) {
      return "Business manager";
    }
    return "Business employee";
  }

  private Map<String, Object> toBusinessUserPayload(UserAccount user) {
    return Map.of(
      "id", user.id(),
      "displayName", user.displayName(),
      "email", user.email(),
      "username", user.username(),
      "active", user.active(),
      "roles", user.roles(),
      "permissions", user.permissions()
    );
  }

  private static boolean isAuthenticated(AuthenticationFlowResult result) {
    return result != null
      && "AUTHENTICATED".equalsIgnoreCase(result.status())
      && result.accessToken() != null
      && !result.accessToken().isBlank();
  }

  private static void appendSessionObservation(
    Map<String, Object> payload,
    UserSessionObservation sessionObservation
  ) {
    payload.put("sessionId", sessionObservation.sessionId());
    payload.put("suspiciousSession", sessionObservation.suspicious());
    payload.put(
      "suspiciousReason",
      sessionObservation.suspiciousReason() == null ? "" : sessionObservation.suspiciousReason()
    );
  }

  public record RegisterPayload(
    String displayName,
    String email,
    String username,
    String password
  ) {
  }

  public record BusinessUserPayload(
    String displayName,
    String email,
    String username,
    String password,
    String roleCode
  ) {
  }

  public record ActivatePayload(String activationToken) {
  }

  public record LoginPayload(
    String username,
    String password,
    String mfaCode
  ) {
  }

  public record PasswordResetRequestPayload(String principal) {
  }

  public record PasswordResetConfirmPayload(
    String resetToken,
    String newPassword
  ) {
  }

  public record RefreshPayload(String refreshToken) {
  }
}
