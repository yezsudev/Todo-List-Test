package com.example.todolist.service;

import com.example.todolist.dto.BulkActionResponse;
import com.example.todolist.dto.TodoRequest;
import com.example.todolist.dto.TodoPageResponse;
import com.example.todolist.dto.TodoResponse;
import com.example.todolist.entity.Priority;
import com.example.todolist.entity.Todo;
import com.example.todolist.exception.ResourceNotFoundException;
import com.example.todolist.mapper.TodoMapper;
import com.example.todolist.repository.TodoRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {

    private final TodoRepository todoRepository;
    private final TodoMapper todoMapper;

    @Transactional(readOnly = true)
    public TodoPageResponse getTodos(String keyword, Boolean status, Priority priority, boolean overdue,
                                     String sort, int page, int size) {
        int safePage = Math.max(page, 0);
        int safeSize = size > 0 ? size : 5;

        var todos = todoRepository.search(
            normalizeKeyword(keyword),
            status,
            priority,
            overdueBefore(overdue),
            PageRequest.of(safePage, safeSize, resolveSort(sort))
        );

        return new TodoPageResponse(
            todos.getContent().stream().map(todoMapper::toResponse).toList(),
            todos.getNumber(),
            todos.getSize(),
            todos.getTotalElements(),
            todos.getTotalPages(),
            todos.hasNext(),
            todos.hasPrevious()
        );
    }

    @Transactional
    public TodoResponse createTodo(TodoRequest request) {
        Todo todo = todoMapper.toEntity(request);
        Todo savedTodo = todoRepository.save(todo);
        return todoMapper.toResponse(savedTodo);
    }

    @Transactional
    public TodoResponse updateTodo(Long id, TodoRequest request) {
        Todo todo = findTodo(id);
        todoMapper.updateEntity(todo, request);
        return todoMapper.toResponse(todoRepository.save(todo));
    }

    @Transactional
    public void deleteTodo(Long id) {
        Todo todo = findTodo(id);
        todoRepository.delete(todo);
    }

    @Transactional
    public TodoResponse toggleTodo(Long id) {
        Todo todo = findTodo(id);
        todo.setCompleted(!todo.isCompleted());
        return todoMapper.toResponse(todoRepository.save(todo));
    }

    /** Marks every incomplete todo matching the current filters as completed. */
    @Transactional
    public BulkActionResponse completeAll(String keyword, Boolean status, Priority priority, boolean overdue) {
        List<Todo> targets = findMatching(keyword, status, priority, overdue).stream()
                .filter(todo -> !todo.isCompleted())
                .toList();
        targets.forEach(todo -> todo.setCompleted(true));
        todoRepository.saveAll(targets);
        return new BulkActionResponse(targets.size());
    }

    /** Deletes every completed todo matching the current filters. */
    @Transactional
    public BulkActionResponse deleteCompleted(String keyword, Boolean status, Priority priority, boolean overdue) {
        List<Todo> targets = findMatching(keyword, status, priority, overdue).stream()
                .filter(Todo::isCompleted)
                .toList();
        todoRepository.deleteAll(targets);
        return new BulkActionResponse(targets.size());
    }

    private List<Todo> findMatching(String keyword, Boolean status, Priority priority, boolean overdue) {
        return todoRepository.findAllMatching(normalizeKeyword(keyword), status, priority, overdueBefore(overdue));
    }

    private LocalDate overdueBefore(boolean overdue) {
        return overdue ? TodoMapper.today() : null;
    }

    private Todo findTodo(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo not found with id: " + id));
    }

    private Sort resolveSort(String sort) {
        String key = sort == null ? "newest" : sort.trim().toLowerCase();
        return switch (key) {
            case "oldest" -> Sort.by(Sort.Order.asc("createdAt"), Sort.Order.asc("id"));
            case "priority" -> Sort.by(Sort.Order.asc("priorityRank"), Sort.Order.desc("createdAt"), Sort.Order.desc("id"));
            case "duedate" -> Sort.by(Sort.Order.asc("dueDateMissing"), Sort.Order.asc("dueDate"), Sort.Order.desc("createdAt"), Sort.Order.desc("id"));
            case "title" -> Sort.by(Sort.Order.asc("title").ignoreCase(), Sort.Order.asc("id"));
            default -> Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id"));
        };
    }

    private String normalizeKeyword(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return null;
        }
        return keyword.trim();
    }
}
