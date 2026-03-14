package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Score;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ScoreRepository extends JpaRepository<Score, Integer> {

    List<Score> findByStudentId(Integer studentId);

    List<Score> findByCourseId(Integer courseId);

    Score findByStudentIdAndCourseId(Integer studentId, Integer courseId);

}
