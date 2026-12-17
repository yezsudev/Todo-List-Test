package com.example.todolist.repository;

import com.example.todolist.config.JpaAuditingConfig;
import com.example.todolist.entity.Priority;
import com.example.todolist.entity.Todo;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
@Import(JpaAuditingConfig.class)
class TodoRepositoryTest {

    private static final LocalDate TODAY = LocalDate.of(2026, 12, 16);

    @Autowired
    private TodoRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
        save("Low later", Priority.LOW, TODAY.plusDays(3), false);
        save("High overdue", Priority.HIGH, TODAY.minusDays(1), false);
        save("Legacy no priority", null, null, false);
        save("Done overdue", Priority.HIGH, TODAY.minusDays(5), true);
        save("Medium today", Priority.MEDIUM, TODAY, false);
    }

    @Test
    void filtersByPriorityTreatingMissingPriorityAsMedium() {
        assertThat(titles(repository.findAllMatching(null, null, Priority.MEDIUM, null)))
                .containsExactlyInAnyOrder("Legacy no priority", "Medium today");
        assertThat(titles(repository.findAllMatching(null, null, Priority.HIGH, null)))
                .containsExactlyInAnyOrder("High overdue", "Done overdue");
    }

    @Test
    void overdueFilterOnlyReturnsIncompleteTodosDueBeforeToday() {
        assertThat(titles(repository.findAllMatching(null, null, null, TODAY)))
                .containsExactly("High overdue");
    }

    @Test
    void sortsByPriorityHighFirst() {
        var page = repository.search(null, false, null, null,
                PageRequest.of(0, 10, Sort.by(Sort.Order.asc("priorityRank"), Sort.Order.asc("id"))));
        assertThat(titles(page.getContent()))
                .containsExactly("High overdue", "Legacy no priority", "Medium today", "Low later");
    }

    @Test
    void sortsByDueDateWithMissingDatesLast() {
        var page = repository.search(null, false, null, null,
                PageRequest.of(0, 10, Sort.by(Sort.Order.asc("dueDateMissing"), Sort.Order.asc("dueDate"), Sort.Order.asc("id"))));
        assertThat(titles(page.getContent()))
                .containsExactly("High overdue", "Medium today", "Low later", "Legacy no priority");
    }

    private void save(String title, Priority priority, LocalDate dueDate, boolean completed) {
        Todo todo = new Todo();
        todo.setTitle(title);
        todo.setPriority(priority);
        todo.setDueDate(dueDate);
        todo.setCompleted(completed);
        repository.saveAndFlush(todo);
    }

    private List<String> titles(List<Todo> todos) {
        return todos.stream().map(Todo::getTitle).toList();
    }
}
