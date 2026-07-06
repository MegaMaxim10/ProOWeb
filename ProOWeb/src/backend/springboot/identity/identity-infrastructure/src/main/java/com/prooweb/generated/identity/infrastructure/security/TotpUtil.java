package com.prooweb.generated.identity.infrastructure.security;

import java.nio.ByteBuffer;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

public class TotpUtil {
  private static final int TOTP_DIGITS = 6;
  private static final long TOTP_TIME_STEP_SECONDS = 30;
  private static final String HMAC_ALGORITHM = "HmacSHA1";

  public static String generateSecret() {
    byte[] secret = new byte[20];
    new SecureRandom().nextBytes(secret);
    return Base64.getEncoder().encodeToString(secret);
  }

  public static String generateProvisioningUri(String username, String secret, String issuer) {
    String safeIssuer = sanitize(issuer != null ? issuer : "ProOWeb");
    String safeUser = sanitize(username != null ? username : "user");
    return "otpauth://totp/" + safeIssuer + ":" + safeUser
      + "?secret=" + secret
      + "&issuer=" + safeIssuer
      + "&algorithm=SHA1&digits=" + TOTP_DIGITS + "&period=" + TOTP_TIME_STEP_SECONDS;
  }

  public static boolean verifyCode(String secret, String code, int window) {
    if (secret == null || code == null || code.isBlank()) return false;
    long timeWindow = Instant.now().getEpochSecond() / TOTP_TIME_STEP_SECONDS;
    byte[] decodedSecret;
    try {
      decodedSecret = Base64.getDecoder().decode(secret);
    } catch (IllegalArgumentException e) {
      return false;
    }
    try {
      for (int i = -window; i <= window; i++) {
        String expected = generateTotp(decodedSecret, timeWindow + i);
        if (constantTimeEquals(code, expected)) return true;
      }
    } catch (GeneralSecurityException e) {
      return false;
    }
    return false;
  }

  private static String generateTotp(byte[] secret, long counter) throws GeneralSecurityException {
    byte[] counterBytes = ByteBuffer.allocate(8).putLong(counter).array();
    Mac mac = Mac.getInstance(HMAC_ALGORITHM);
    mac.init(new SecretKeySpec(secret, HMAC_ALGORITHM));
    byte[] hash = mac.doFinal(counterBytes);
    int offset = hash[hash.length - 1] & 0xf;
    int binary = ((hash[offset] & 0x7f) << 24)
      | ((hash[offset + 1] & 0xff) << 16)
      | ((hash[offset + 2] & 0xff) << 8)
      | (hash[offset + 3] & 0xff);
    int otp = binary % (int) Math.pow(10, TOTP_DIGITS);
    return String.format("%0" + TOTP_DIGITS + "d", otp);
  }

  private static boolean constantTimeEquals(String a, String b) {
    if (a.length() != b.length()) return false;
    int result = 0;
    for (int i = 0; i < a.length(); i++) {
      result |= a.charAt(i) ^ b.charAt(i);
    }
    return result == 0;
  }

  private static String sanitize(String value) {
    return value.replace(":", "").replace("%", "").replace("?", "");
  }
}
