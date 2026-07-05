package com.example.todolist.dto;

import java.util.List;

public record TodoPageResponse(
        List<TodoResponse> items,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean hasNext,
        boolean hasPrevious
) {
}