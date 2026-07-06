package com.prooweb.generated.gateway.security;

import com.prooweb.generated.identity.application.port.in.ReadIdentityUserCredentialsUseCase;
import com.prooweb.generated.identity.domain.model.UserCredentials;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
  private final SecretKey signingKey;
  private final ReadIdentityUserCredentialsUseCase readIdentityUserCredentialsUseCase;
  private final PasswordEncoder passwordEncoder;

  public JwtAuthenticationFilter(
      @Value("${app.auth.jwt.secret}") String secret,
      ReadIdentityUserCredentialsUseCase readIdentityUserCredentialsUseCase,
      PasswordEncoder passwordEncoder) {
    this.signingKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    this.readIdentityUserCredentialsUseCase = readIdentityUserCredentialsUseCase;
    this.passwordEncoder = passwordEncoder;
  }

  @Override
  protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
      throws ServletException, IOException {
    String authHeader = request.getHeader("Authorization");
    if (authHeader == null) {
      chain.doFilter(request, response);
      return;
    }

    if (authHeader.startsWith("Bearer ")) {
      handleBearer(authHeader.substring(7));
    } else if (authHeader.startsWith("Basic ")) {
      handleBasic(authHeader.substring(6));
    }

    chain.doFilter(request, response);
  }

  private void handleBearer(String token) {
    try {
      Claims claims = Jwts.parser()
        .verifyWith(signingKey)
        .build()
        .parseSignedClaims(token)
        .getPayload();

      String username = claims.getSubject();
      if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
        List<String> roles = claims.get("roles", List.class);
        List<SimpleGrantedAuthority> authorities = roles != null
          ? roles.stream().map(SimpleGrantedAuthority::new).toList()
          : Collections.emptyList();

        UsernamePasswordAuthenticationToken authentication =
          new UsernamePasswordAuthenticationToken(username, null, authorities);
        SecurityContextHolder.getContext().setAuthentication(authentication);
      }
    } catch (Exception ignored) {
      SecurityContextHolder.clearContext();
    }
  }

  private void handleBasic(String base64Credentials) {
    try {
      String decoded = new String(Base64.getDecoder().decode(base64Credentials));
      int colon = decoded.indexOf(':');
      if (colon <= 0) return;

      String username = decoded.substring(0, colon);
      String password = decoded.substring(colon + 1);

      Optional<UserCredentials> credentials = readIdentityUserCredentialsUseCase.readByUsername(username);
      if (credentials.isEmpty() || !credentials.get().active()) return;

      UserDetails userDetails = User.withUsername(credentials.get().username())
        .password(credentials.get().passwordDigest())
        .authorities(credentials.get().authorities().toArray(String[]::new))
        .build();

      if (!passwordEncoder.matches(password, userDetails.getPassword())) return;

      UsernamePasswordAuthenticationToken authentication =
        new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
      SecurityContextHolder.getContext().setAuthentication(authentication);
    } catch (Exception ignored) {
      SecurityContextHolder.clearContext();
    }
  }
}
