package com.example.todolist.config;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.TemporalAccessor;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

class JpaAuditingConfigTest {

    @Test
    void auditingDateTimeProviderUsesVietnamTime() {
        JpaAuditingConfig config = new JpaAuditingConfig();

        Optional<TemporalAccessor> currentDateTime = config.auditingDateTimeProvider().getNow();

        assertThat(currentDateTime).isPresent();

        LocalDateTime actual = LocalDateTime.from(currentDateTime.get());
        LocalDateTime vietnamNow = LocalDateTime.now(ZoneId.of("Asia/Ho_Chi_Minh"));

        assertThat(actual).isBetween(vietnamNow.minusSeconds(2), vietnamNow.plusSeconds(2));
    }
}
