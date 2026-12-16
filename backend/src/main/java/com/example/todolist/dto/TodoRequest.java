package com.example.todolist.dto;

import com.example.todolist.entity.Priority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import com.example.todolist.validation.CleanText;

import java.time.LocalDate;

public record TodoRequest(
        @NotBlank(message = "title is required")
        @Size(max = 120, message = "title must be 120 characters or fewer")
        @CleanText(message = "title can only contain letters, numbers, spaces, and common punctuation")
        String title,

        @Size(max = 500, message = "description must be 500 characters or fewer")
        @CleanText(message = "description can only contain letters, numbers, spaces, and common punctuation", allowBlank = true)
        String description,

        Priority priority,

        LocalDate dueDate
) {
    public TodoRequest(String title, String description) {
        this(title, description, null, null);
    }
}
