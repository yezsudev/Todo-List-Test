package com.example.todolist.repository;

import com.example.todolist.entity.Todo;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface TodoRepository extends JpaRepository<Todo, Long> {

    @Query("""
            select t from Todo t
            where (:status is null or t.completed = :status)
              and (:keyword is null
                   or lower(t.title) like lower(concat('%', :keyword, '%'))
                   or lower(t.description) like lower(concat('%', :keyword, '%')))
                order by t.createdAt desc
            """)
              Page<Todo> search(
                @Param("keyword") String keyword,
                @Param("status") Boolean status,
                Pageable pageable
              );
}
