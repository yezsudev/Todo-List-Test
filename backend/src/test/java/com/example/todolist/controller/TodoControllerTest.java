package com.example.todolist.controller;

import com.example.todolist.dto.BulkActionResponse;
import com.example.todolist.dto.TodoRequest;
import com.example.todolist.entity.Priority;
import com.example.todolist.dto.TodoPageResponse;
import com.example.todolist.dto.TodoResponse;
import com.example.todolist.exception.GlobalExceptionHandler;
import com.example.todolist.exception.ResourceNotFoundException;
import com.example.todolist.service.TodoService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;

import static org.hamcrest.Matchers.containsString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(TodoController.class)
@Import(GlobalExceptionHandler.class)
class TodoControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private TodoService todoService;

    @Test
    void returnsTodosWithOptionalFilters() throws Exception {
        TodoResponse response = new TodoResponse(
                1L,
                "Write tests",
                "Cover controller behavior",
                false,
                Priority.HIGH,
                LocalDate.of(2026, 12, 20),
                false,
                OffsetDateTime.now(),
                OffsetDateTime.now()
        );

            when(todoService.getTodos("test", false, null, false, "newest", 0, 5)).thenReturn(
                new TodoPageResponse(List.of(response), 0, 5, 1, 1, false, false)
            );

        mockMvc.perform(get("/api/todos")
                        .param("keyword", "test")
                    .param("status", "false"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.items[0].title").value("Write tests"))
                .andExpect(jsonPath("$.items[0].priority").value("HIGH"))
                .andExpect(jsonPath("$.items[0].dueDate").value("2026-12-20"))
                .andExpect(jsonPath("$.page").value(0))
                .andExpect(jsonPath("$.size").value(5));

            verify(todoService).getTodos("test", false, null, false, "newest", 0, 5);
    }

        @Test
        void rejectsInvalidPaginationParameters() throws Exception {
            mockMvc.perform(get("/api/todos")
                            .param("page", "-1")
                            .param("size", "0"))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.message", containsString("page")));
        }

    @Test
    void rejectsBlankTitle() throws Exception {
        TodoRequest request = new TodoRequest("", "Missing title");

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("title")));
    }

    @Test
    void rejectsSpecialCharactersInTitle() throws Exception {
        TodoRequest request = new TodoRequest("Fix @home!", "Invalid title");

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.message", containsString("title can only contain letters, numbers, spaces, and common punctuation")));
    }

        @Test
        void allowsCommonPunctuationInTitle() throws Exception {
        TodoRequest request = new TodoRequest("Plan v2.0 - Sprint #3", "Release prep");

        when(todoService.createTodo(request)).thenReturn(new TodoResponse(
            1L,
            "Plan v2.0 - Sprint #3",
            "Release prep",
            false,
            Priority.MEDIUM,
            null,
            false,
            OffsetDateTime.now(),
            OffsetDateTime.now()
        ));

        mockMvc.perform(post("/api/todos")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title").value("Plan v2.0 - Sprint #3"));
        }

    @Test
    void rejectsBlockedLanguageInDescription() throws Exception {
        TodoRequest request = new TodoRequest("Write docs", "This is shit");

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("description can only contain letters, numbers, spaces, and common punctuation")));
    }

    @Test
    void returnsNotFoundWhenTodoIsMissing() throws Exception {
        when(todoService.toggleTodo(10L)).thenThrow(new ResourceNotFoundException("Todo not found with id: 10"));

        mockMvc.perform(patch("/api/todos/10/toggle"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Todo not found with id: 10"));
    }

    @Test
    void passesPriorityAndOverdueFilters() throws Exception {
        when(todoService.getTodos(null, null, Priority.HIGH, true, "duedate", 0, 5)).thenReturn(
                new TodoPageResponse(List.of(), 0, 5, 0, 0, false, false)
        );

        mockMvc.perform(get("/api/todos")
                        .param("priority", "HIGH")
                        .param("overdue", "true")
                        .param("sort", "duedate"))
                .andExpect(status().isOk());

        verify(todoService).getTodos(null, null, Priority.HIGH, true, "duedate", 0, 5);
    }

    @Test
    void rejectsUnknownPriorityFilter() throws Exception {
        mockMvc.perform(get("/api/todos").param("priority", "URGENT"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("priority")));
    }

    @Test
    void createsTodoWithPriorityAndDueDate() throws Exception {
        TodoRequest request = new TodoRequest("Pay bills", null, Priority.HIGH, LocalDate.of(2026, 12, 31));
        when(todoService.createTodo(request)).thenReturn(new TodoResponse(
                5L, "Pay bills", null, false, Priority.HIGH, LocalDate.of(2026, 12, 31), false,
                OffsetDateTime.now(), OffsetDateTime.now()));

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"Pay bills\",\"priority\":\"HIGH\",\"dueDate\":\"2026-12-31\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.priority").value("HIGH"))
                .andExpect(jsonPath("$.dueDate").value("2026-12-31"));
    }

    @Test
    void rejectsInvalidPriorityInBody() throws Exception {
        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"Pay bills\",\"priority\":\"URGENT\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message", containsString("priority")));
    }

    @Test
    void completesAllMatchingTodos() throws Exception {
        when(todoService.completeAll("bill", null, Priority.HIGH, false)).thenReturn(new BulkActionResponse(3));

        mockMvc.perform(patch("/api/todos/complete-all")
                        .param("keyword", "bill")
                        .param("priority", "HIGH"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.affected").value(3));
    }

    @Test
    void deletesCompletedMatchingTodos() throws Exception {
        when(todoService.deleteCompleted(null, true, null, false)).thenReturn(new BulkActionResponse(2));

        mockMvc.perform(delete("/api/todos/completed").param("status", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.affected").value(2));
    }
}
