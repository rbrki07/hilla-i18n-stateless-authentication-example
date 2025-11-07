package com.example.application.security;

import java.util.Optional;

import com.vaadin.flow.server.auth.AnonymousAllowed;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import com.vaadin.hilla.BrowserCallable;

import org.springframework.security.oauth2.jwt.Jwt;

@BrowserCallable
@AnonymousAllowed
public class UserInfoService {

    public Optional<UserInfo> getUserInfo() {
        SecurityContext context = SecurityContextHolder.getContext();
        Object principal = context.getAuthentication().getPrincipal();
        if (principal instanceof Jwt jwt) {
            return Optional.of(new UserInfo(jwt));
        }
        return Optional.empty();
    }
}
