package com.example.application.security;

import java.util.Collection;
import java.util.Collections;

import jakarta.annotation.Nonnull;

public class UserInfo {

    @Nonnull
    private String name;

    @Nonnull
    private Collection<String> authorities;

    public UserInfo(String name, Collection<String> authorities) {
        this.name = name;
        this.authorities = Collections.unmodifiableCollection(authorities);
    }

    public String getName() {
        return name;
    }

    public Collection<String> getAuthorities() {
        return authorities;
    }

}