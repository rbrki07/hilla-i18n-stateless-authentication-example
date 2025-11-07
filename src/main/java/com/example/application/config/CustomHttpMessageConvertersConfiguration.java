package com.example.application.config;

import com.example.application.converter.MapToPlainTextConverter;
import org.springframework.boot.autoconfigure.http.HttpMessageConverters;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.converter.HttpMessageConverter;

@Configuration(proxyBeanMethods = false)
public class CustomHttpMessageConvertersConfiguration {

    @Bean
    public HttpMessageConverters customConverters() {
        HttpMessageConverter<?> mapToPlainTextConverter = new MapToPlainTextConverter();
        return new HttpMessageConverters(mapToPlainTextConverter);
    }
}
