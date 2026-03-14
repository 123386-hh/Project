package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Score;
import com.example.studentmanagement.entity.User;
import com.example.studentmanagement.repository.ScoreRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/scores")
public class ScoreController {

    @Autowired
    private ScoreRepository scoreRepository;

    @Autowired
    private UserRepository userRepository;

    // 获取学生自己的成绩
    @GetMapping("/student")
    public ResponseEntity<List<Score>> getStudentScores() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User student = userRepository.findByUsername(username);

        List<Score> scores = scoreRepository.findByStudentId(student.getId());
        return ResponseEntity.ok(scores);
    }

    // 获取课程的成绩
    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Score>> getCourseScores(@PathVariable Integer courseId) {
        List<Score> scores = scoreRepository.findByCourseId(courseId);
        return ResponseEntity.ok(scores);
    }

    // 获取单个成绩
    @GetMapping("/{id}")
    public ResponseEntity<Score> getScoreById(@PathVariable Integer id) {
        Score score = scoreRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (score == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(score);
    }

    // 创建或更新成绩
    @PostMapping
    public ResponseEntity<Score> saveScore(@RequestBody Score score) {
        if (score == null) {
            return ResponseEntity.badRequest().build();
        }
        // 计算等级和绩点
        calculateGradeAndGpa(score);

        // 检查是否已存在该学生的该课程成绩
        Score existingScore = scoreRepository.findByStudentIdAndCourseId(Objects.requireNonNull(score.getStudent()).getId(), Objects.requireNonNull(score.getCourse()).getId());
        if (existingScore != null) {
            // 更新现有成绩
            existingScore.setScore(Objects.requireNonNull(score.getScore()));
            calculateGradeAndGpa(existingScore);
            score = existingScore;
        }

        Score savedScore = scoreRepository.save(score);
        return ResponseEntity.ok(savedScore);
    }

    // 更新成绩
    @PutMapping("/{id}")
    public ResponseEntity<Score> updateScore(@PathVariable Integer id, @RequestBody Score score) {
        Score existingScore = scoreRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (existingScore == null || score == null) {
            return ResponseEntity.notFound().build();
        }

        // 更新成绩
        existingScore.setScore(Objects.requireNonNull(score.getScore()));
        calculateGradeAndGpa(existingScore);

        Score updatedScore = scoreRepository.save(existingScore);
        return ResponseEntity.ok(updatedScore);
    }

    // 删除成绩
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteScore(@PathVariable Integer id) {
        Score score = scoreRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (score == null) {
            return ResponseEntity.notFound().build();
        }
        scoreRepository.delete(score);
        return ResponseEntity.noContent().build();
    }

    // 计算等级和绩点
    private void calculateGradeAndGpa(Score score) {
        double scoreValue = score.getScore();
        String grade;
        double gpa;

        if (scoreValue >= 90) {
            grade = "A";
            gpa = 4.0;
        } else if (scoreValue >= 85) {
            grade = "A-";
            gpa = 3.7;
        } else if (scoreValue >= 80) {
            grade = "B+";
            gpa = 3.3;
        } else if (scoreValue >= 75) {
            grade = "B";
            gpa = 3.0;
        } else if (scoreValue >= 70) {
            grade = "B-";
            gpa = 2.7;
        } else if (scoreValue >= 65) {
            grade = "C+";
            gpa = 2.3;
        } else if (scoreValue >= 60) {
            grade = "C";
            gpa = 2.0;
        } else {
            grade = "D";
            gpa = 1.0;
        }

        score.setGrade(grade);
        score.setGpa(gpa);
    }

}
