package com.example.todolist.repository;

import com.example.todolist.entity.Priority;
import com.example.todolist.entity.Todo;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface TodoRepository extends JpaRepository<Todo, Long> {

    /**
     * Shared filter. {@code overdueBefore} (today) restricts to incomplete todos due before that date;
     * null disables the overdue filter. A null priority in the database counts as MEDIUM.
     */
    String FILTER = """
            (:status is null or t.completed = :status)
              and (:keyword is null
                   or lower(t.title) like lower(concat('%', :keyword, '%'))
                   or lower(t.description) like lower(concat('%', :keyword, '%')))
              and (:priority is null or coalesce(t.priority, com.example.todolist.entity.Priority.MEDIUM) = :priority)
              and (:overdueBefore is null or (t.completed = false and t.dueDate < :overdueBefore))
            """;

    @Query("select t from Todo t where " + FILTER)
    Page<Todo> search(
            @Param("keyword") String keyword,
            @Param("status") Boolean status,
            @Param("priority") Priority priority,
            @Param("overdueBefore") LocalDate overdueBefore,
            Pageable pageable
    );

    @Query("select t from Todo t where " + FILTER)
    List<Todo> findAllMatching(
            @Param("keyword") String keyword,
            @Param("status") Boolean status,
            @Param("priority") Priority priority,
            @Param("overdueBefore") LocalDate overdueBefore
    );
}
