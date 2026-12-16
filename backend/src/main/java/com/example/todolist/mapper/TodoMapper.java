package com.example.todolist.mapper;

import com.example.todolist.dto.TodoRequest;
import com.example.todolist.dto.TodoResponse;
import com.example.todolist.entity.Priority;
import com.example.todolist.entity.Todo;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.OffsetDateTime;

@Component
public class TodoMapper {

    public static final ZoneId APP_ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    public Todo toEntity(TodoRequest request) {
        Todo todo = new Todo();
        updateEntity(todo, request);
        return todo;
    }

    public void updateEntity(Todo todo, TodoRequest request) {
        todo.setTitle(request.title().trim());
        todo.setDescription(normalizeDescription(request.description()));
        todo.setPriority(request.priority() == null ? Priority.MEDIUM : request.priority());
        todo.setDueDate(request.dueDate());
    }

    public TodoResponse toResponse(Todo todo) {
        return new TodoResponse(
                todo.getId(),
                todo.getTitle(),
                todo.getDescription(),
                todo.isCompleted(),
                todo.getPriority() == null ? Priority.MEDIUM : todo.getPriority(),
                todo.getDueDate(),
                isOverdue(todo),
                toOffsetDateTime(todo.getCreatedAt()),
                toOffsetDateTime(todo.getUpdatedAt())
        );
    }

    public static LocalDate today() {
        return LocalDate.now(APP_ZONE);
    }

    private boolean isOverdue(Todo todo) {
        return !todo.isCompleted() && todo.getDueDate() != null && todo.getDueDate().isBefore(today());
    }

    private OffsetDateTime toOffsetDateTime(LocalDateTime dateTime) {
        if (dateTime == null) {
            return null;
        }
        return dateTime.atZone(APP_ZONE).toOffsetDateTime();
    }

    private String normalizeDescription(String description) {
        if (description == null || description.isBlank()) {
            return null;
        }
        return description.trim();
    }
}
