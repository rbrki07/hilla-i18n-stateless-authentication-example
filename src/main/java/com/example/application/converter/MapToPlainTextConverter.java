package com.example.application.converter;

import org.jetbrains.annotations.NotNull;
import org.springframework.http.HttpInputMessage;
import org.springframework.http.HttpOutputMessage;
import org.springframework.http.MediaType;
import org.springframework.http.converter.AbstractHttpMessageConverter;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.http.converter.HttpMessageNotWritableException;
import org.springframework.util.StreamUtils;

import java.io.IOException;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public class MapToPlainTextConverter extends AbstractHttpMessageConverter<Map> {

    public MapToPlainTextConverter() {
        super(new MediaType("text", "plain", StandardCharsets.ISO_8859_1));
    }

    @Override
    protected boolean supports(@NotNull Class<?> clazz) {
        // This converter supports any class that is assignable from Map
        return Map.class.isAssignableFrom(clazz);
    }

    @NotNull
    @Override
    protected Map<String, Object> readInternal(@NotNull Class<? extends Map> clazz, @NotNull HttpInputMessage inputMessage)
            throws IOException, HttpMessageNotReadableException {
        // This converter is primarily for writing, not reading complex maps from plain text
        // You would need a parsing strategy here if you wanted to read plain text into a map
        throw new UnsupportedOperationException("Reading Map from plain text is not supported by this converter.");
    }

    @Override
    protected void writeInternal(@NotNull Map map, @NotNull HttpOutputMessage outputMessage) throws HttpMessageNotWritableException {
        try {
            Charset charset = StandardCharsets.ISO_8859_1;

            StringBuilder builder = new StringBuilder();
            map.forEach((key, value) -> {
                builder.append(key).append(": ").append(value).append("\n");
            });

            StreamUtils.copy(builder.toString(), charset, outputMessage.getBody());
        } catch (Exception e) {
            throw new HttpMessageNotWritableException("Could not write map to plain text", e);
        }
    }
}