package com.example.todolist.controller;

import com.example.todolist.dto.BulkActionResponse;
import com.example.todolist.dto.TodoRequest;
import com.example.todolist.dto.TodoPageResponse;
import com.example.todolist.dto.TodoResponse;
import com.example.todolist.entity.Priority;
import com.example.todolist.service.TodoService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.validation.annotation.Validated;

@RestController
@Validated
@RequiredArgsConstructor
@RequestMapping("/api/todos")
public class TodoController {

    private final TodoService todoService;

    @GetMapping
    public ResponseEntity<TodoPageResponse> getTodos(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(defaultValue = "false") boolean overdue,
            @RequestParam(defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "0") @Min(value = 0, message = "page must be 0 or greater") int page,
            @RequestParam(defaultValue = "5") @Min(value = 1, message = "size must be 1 or greater") @Max(value = 50, message = "size must be 50 or fewer") int size
    ) {
        return ResponseEntity.ok(todoService.getTodos(keyword, status, priority, overdue, sort, page, size));
    }

    @PostMapping
    public ResponseEntity<TodoResponse> createTodo(@Valid @RequestBody TodoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(todoService.createTodo(request));
    }

    @PatchMapping("/complete-all")
    public ResponseEntity<BulkActionResponse> completeAll(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(defaultValue = "false") boolean overdue
    ) {
        return ResponseEntity.ok(todoService.completeAll(keyword, status, priority, overdue));
    }

    @DeleteMapping("/completed")
    public ResponseEntity<BulkActionResponse> deleteCompleted(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Boolean status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(defaultValue = "false") boolean overdue
    ) {
        return ResponseEntity.ok(todoService.deleteCompleted(keyword, status, priority, overdue));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TodoResponse> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request
    ) {
        return ResponseEntity.ok(todoService.updateTodo(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<TodoResponse> toggleTodo(@PathVariable Long id) {
        return ResponseEntity.ok(todoService.toggleTodo(id));
    }
}
