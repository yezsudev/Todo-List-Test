package com.example.todolist.dto;

import com.example.todolist.entity.Priority;

import java.time.LocalDate;
import java.time.OffsetDateTime;

public record TodoResponse(
        Long id,
        String title,
        String description,
        boolean completed,
        Priority priority,
        LocalDate dueDate,
        boolean overdue,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt
) {
}
