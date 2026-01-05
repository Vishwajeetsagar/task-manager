package com.vishwa.taskmanager.task_manager.Repository;

import com.vishwa.taskmanager.task_manager.Entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
}
