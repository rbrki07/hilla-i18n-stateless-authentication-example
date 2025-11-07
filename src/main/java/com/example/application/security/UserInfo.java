package com.example.application.security;

import jakarta.annotation.Nonnull;
import org.springframework.security.oauth2.jwt.Jwt;

public class UserInfo {

    @Nonnull
    private String username;

    public UserInfo(Jwt jwt) {
        this.username = jwt.getSubject();
    }

    @Nonnull
    public String getUsername() {
        return username;
    }

    public void setUsername(@Nonnull String username) {
        this.username = username;
    }
}