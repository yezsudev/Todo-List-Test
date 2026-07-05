package com.example.todolist.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.List;
import java.util.Locale;
import java.util.regex.Pattern;

public class CleanTextValidator implements ConstraintValidator<CleanText, String> {

    private static final Pattern ALLOWED_PATTERN = Pattern.compile("^[\\p{L}\\p{N}\\s.,!?;:'\"()\\-_/&#+]+$");
    private static final List<String> BANNED_WORDS = List.of(
            "fuck",
            "shit",
            "damn"
    );

    private boolean allowBlank;

    @Override
    public void initialize(CleanText constraintAnnotation) {
        allowBlank = constraintAnnotation.allowBlank();
    }

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return allowBlank;
        }

        String normalized = value.trim();

        if (!ALLOWED_PATTERN.matcher(normalized).matches()) {
            return false;
        }

        String lowerCase = normalized.toLowerCase(Locale.ROOT);

        return BANNED_WORDS.stream().noneMatch(lowerCase::contains);
    }
}