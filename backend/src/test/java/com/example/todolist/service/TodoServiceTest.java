package com.example.todolist.service;

import com.example.todolist.dto.TodoRequest;
import com.example.todolist.dto.TodoPageResponse;
import com.example.todolist.dto.TodoResponse;
import com.example.todolist.entity.Priority;
import com.example.todolist.entity.Todo;
import com.example.todolist.exception.ResourceNotFoundException;
import com.example.todolist.mapper.TodoMapper;
import com.example.todolist.repository.TodoRepository;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class TodoServiceTest {

    private TodoRepository todoRepository;
    private TodoService todoService;

    @BeforeEach
    void setUp() {
        todoRepository = mock(TodoRepository.class);
        todoService = new TodoService(todoRepository, new TodoMapper());
    }

    @Test
    void createsTodoAsIncomplete() {
        TodoRequest request = new TodoRequest("Learn Spring", "Build a small API");
        Todo savedTodo = new Todo();
        savedTodo.setId(1L);
        savedTodo.setTitle("Learn Spring");
        savedTodo.setDescription("Build a small API");
        savedTodo.setCompleted(false);

        when(todoRepository.save(any(Todo.class))).thenReturn(savedTodo);

        TodoResponse response = todoService.createTodo(request);

        assertThat(response.id()).isEqualTo(1L);
        assertThat(response.title()).isEqualTo("Learn Spring");
        assertThat(response.completed()).isFalse();
        assertThat(response.priority()).isEqualTo(Priority.MEDIUM);
    }

    @Test
    void searchesTodosByKeywordAndStatus() {
        Todo todo = new Todo();
        todo.setId(2L);
        todo.setTitle("Test API");
        todo.setCompleted(true);

        PageRequest pageable = PageRequest.of(0, 5, Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        when(todoRepository.search("test", true, null, null, pageable))
                .thenReturn(new PageImpl<>(List.of(todo), pageable, 1));

        TodoPageResponse response = todoService.getTodos("test", true, null, false, "newest", 0, 5);

        assertThat(response.items()).hasSize(1);
        assertThat(response.items().getFirst().title()).isEqualTo("Test API");
        assertThat(response.totalPages()).isEqualTo(1);
        verify(todoRepository).search("test", true, null, null, pageable);
    }

    @Test
    void sortsByTitleWhenRequested() {
        PageRequest pageable = PageRequest.of(0, 5, Sort.by(Sort.Order.asc("title").ignoreCase(), Sort.Order.asc("id")));
        when(todoRepository.search(null, null, null, null, pageable))
                .thenReturn(new PageImpl<>(List.of(), pageable, 0));

        todoService.getTodos(null, null, null, false, "title", 0, 5);

        verify(todoRepository).search(null, null, null, null, pageable);
    }

    @Test
    void togglesTodoCompletion() {
        Todo todo = new Todo();
        todo.setId(3L);
        todo.setTitle("Review code");
        todo.setCompleted(false);

        when(todoRepository.findById(3L)).thenReturn(Optional.of(todo));
        when(todoRepository.save(todo)).thenReturn(todo);

        TodoResponse response = todoService.toggleTodo(3L);

        assertThat(response.completed()).isTrue();
    }

    @Test
    void throwsWhenTodoDoesNotExist() {
        when(todoRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> todoService.toggleTodo(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Todo not found with id: 99");
    }

    @Test
    void storesPriorityAndDueDateFromRequest() {
        LocalDate due = LocalDate.of(2026, 12, 31);
        when(todoRepository.save(any(Todo.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TodoResponse response = todoService.createTodo(new TodoRequest("Pay bills", null, Priority.HIGH, due));

        assertThat(response.priority()).isEqualTo(Priority.HIGH);
        assertThat(response.dueDate()).isEqualTo(due);
    }

    @Test
    void marksIncompletePastDueTodosAsOverdue() {
        Todo late = todo(4L, false, TodoMapper.today().minusDays(1));
        Todo doneLate = todo(5L, true, TodoMapper.today().minusDays(1));
        Todo dueToday = todo(6L, false, TodoMapper.today());
        PageRequest pageable = PageRequest.of(0, 5, Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        when(todoRepository.search(null, null, null, null, pageable))
                .thenReturn(new PageImpl<>(List.of(late, doneLate, dueToday), pageable, 3));

        TodoPageResponse response = todoService.getTodos(null, null, null, false, "newest", 0, 5);

        assertThat(response.items()).extracting(TodoResponse::overdue).containsExactly(true, false, false);
    }

    @Test
    void overdueFilterPassesTodayToRepository() {
        PageRequest pageable = PageRequest.of(0, 5, Sort.by(Sort.Order.asc("dueDateMissing"), Sort.Order.asc("dueDate"),
                Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        when(todoRepository.search(null, null, Priority.HIGH, TodoMapper.today(), pageable))
                .thenReturn(new PageImpl<>(List.of(), pageable, 0));

        todoService.getTodos(null, null, Priority.HIGH, true, "dueDate", 0, 5);

        verify(todoRepository).search(null, null, Priority.HIGH, TodoMapper.today(), pageable);
    }

    @Test
    void sortsByPriorityRankWhenRequested() {
        PageRequest pageable = PageRequest.of(0, 5, Sort.by(Sort.Order.asc("priorityRank"),
                Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        when(todoRepository.search(null, null, null, null, pageable))
                .thenReturn(new PageImpl<>(List.of(), pageable, 0));

        todoService.getTodos(null, null, null, false, "priority", 0, 5);

        verify(todoRepository).search(null, null, null, null, pageable);
    }

    @Test
    void completeAllOnlyCompletesIncompleteMatchingTodos() {
        Todo open = todo(7L, false, null);
        Todo done = todo(8L, true, null);
        when(todoRepository.findAllMatching("bill", null, null, null)).thenReturn(List.of(open, done));

        var result = todoService.completeAll(" bill ", null, null, false);

        assertThat(result.affected()).isEqualTo(1);
        assertThat(open.isCompleted()).isTrue();
        verify(todoRepository).saveAll(List.of(open));
    }

    @Test
    void deleteCompletedOnlyDeletesCompletedMatchingTodos() {
        Todo open = todo(9L, false, null);
        Todo done = todo(10L, true, null);
        when(todoRepository.findAllMatching(null, null, Priority.LOW, null)).thenReturn(List.of(open, done));

        var result = todoService.deleteCompleted(null, null, Priority.LOW, false);

        assertThat(result.affected()).isEqualTo(1);
        verify(todoRepository).deleteAll(List.of(done));
    }

    private Todo todo(Long id, boolean completed, LocalDate dueDate) {
        Todo todo = new Todo();
        todo.setId(id);
        todo.setTitle("Todo " + id);
        todo.setCompleted(completed);
        todo.setDueDate(dueDate);
        return todo;
    }
}
