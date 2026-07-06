package com.prooweb.generated.gateway.security;

import com.prooweb.generated.identity.application.port.in.ReadIdentityUserCredentialsUseCase;
import com.prooweb.generated.identity.domain.model.UserCredentials;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class SecurityBeansConfig {

  @Bean
  PasswordEncoder passwordEncoder() {
    return new Pbkdf2WorkspacePasswordEncoder();
  }

  @Bean
  UserDetailsService userDetailsService(ReadIdentityUserCredentialsUseCase readIdentityUserCredentialsUseCase) {
    return (username) -> readIdentityUserCredentialsUseCase.readByUsername(username)
      .map(this::toUserDetails)
      .orElseThrow(() -> new UsernameNotFoundException("Unknown user: " + username));
  }

  private UserDetails toUserDetails(UserCredentials credentials) {
    User.UserBuilder userBuilder = User.withUsername(credentials.username())
      .password(credentials.passwordDigest())
      .authorities(credentials.authorities().toArray(String[]::new));

    if (!credentials.active()) {
      userBuilder.disabled(true);
    }

    return userBuilder.build();
  }
}
