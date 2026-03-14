package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.CourseSchedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseScheduleRepository extends JpaRepository<CourseSchedule, Integer> {

    List<CourseSchedule> findByClassEntityId(Integer classId);

    List<CourseSchedule> findByTeacherId(Integer teacherId);

}
