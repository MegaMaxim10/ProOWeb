package com.prooweb.generated.gateway.security;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;
import java.util.concurrent.atomic.LongAdder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.annotation.Order;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

@Component
@Order(1)
@ConditionalOnProperty(name = "app.auth.rate-limiting.enabled", havingValue = "true", matchIfMissing = true)
public class RateLimitingFilter implements Filter {
  private static final Logger log = LoggerFactory.getLogger(RateLimitingFilter.class);
  private static final int MAX_REQUESTS = 100;
  private static final long WINDOW_SECONDS = 60;
  private static final int MAX_LOGIN_REQUESTS = 10;
  private static final long LOGIN_WINDOW_SECONDS = 300;

  private final ConcurrentHashMap<String, SlidingWindowCounter> counters = new ConcurrentHashMap<>();
  private final ConcurrentHashMap<String, SlidingWindowCounter> loginCounters = new ConcurrentHashMap<>();

  @Override
  public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
      throws IOException, ServletException {
    HttpServletRequest httpRequest = (HttpServletRequest) request;
    HttpServletResponse httpResponse = (HttpServletResponse) response;
    String clientIp = resolveClientIp(httpRequest);
    String path = httpRequest.getRequestURI();

    boolean isLoginRequest = path != null && (
      path.contains("/api/auth/login") ||
      path.contains("/api/auth/refresh") ||
      path.contains("/api/auth/external")
    );

    if (isLoginRequest) {
      if (isRateLimited(loginCounters, clientIp, MAX_LOGIN_REQUESTS, LOGIN_WINDOW_SECONDS)) {
        log.warn("Rate limit exceeded for login endpoint from IP: {}", clientIp);
        httpResponse.setStatus(429);
        httpResponse.setContentType("application/json");
        httpResponse.getWriter().write("{\"status\":\"RATE_LIMITED\",\"message\":\"Too many login attempts. Try again later.\"}");
        return;
      }
    } else if (isRateLimited(counters, clientIp, MAX_REQUESTS, WINDOW_SECONDS)) {
      log.warn("Rate limit exceeded for IP: {}", clientIp);
      httpResponse.setStatus(429);
      httpResponse.setContentType("application/json");
      httpResponse.getWriter().write("{\"status\":\"RATE_LIMITED\",\"message\":\"Too many requests. Try again later.\"}");
      return;
    }

    chain.doFilter(request, response);
  }

  private boolean isRateLimited(ConcurrentHashMap<String, SlidingWindowCounter> counterMap, String key, int maxRequests, long windowSeconds) {
    SlidingWindowCounter counter = counterMap.computeIfAbsent(key, k -> new SlidingWindowCounter());
    return counter.incrementAndCheck(maxRequests, windowSeconds);
  }

  private String resolveClientIp(HttpServletRequest request) {
    String xfHeader = request.getHeader("X-Forwarded-For");
    if (xfHeader != null && !xfHeader.isBlank()) {
      return xfHeader.split(",")[0].trim();
    }
    String remoteAddr = request.getRemoteAddr();
    return remoteAddr != null ? remoteAddr : "unknown";
  }

  private static class SlidingWindowCounter {
    private final ConcurrentLinkedDeque<Long> timestamps = new ConcurrentLinkedDeque<>();
    private final LongAdder size = new LongAdder();

    boolean incrementAndCheck(int maxRequests, long windowSeconds) {
      long now = Instant.now().getEpochSecond();
      long cutoff = now - windowSeconds;
      timestamps.addLast(now);
      size.increment();
      while (true) {
        Long oldest = timestamps.peekFirst();
        if (oldest == null || oldest >= cutoff) break;
        timestamps.pollFirst();
        size.decrement();
      }
      return size.sum() > maxRequests;
    }
  }
}
