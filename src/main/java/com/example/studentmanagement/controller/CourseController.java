package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Course;
import com.example.studentmanagement.entity.User;
import com.example.studentmanagement.repository.CourseRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private UserRepository userRepository;

    // 获取所有课程
    @GetMapping
    public ResponseEntity<List<Course>> getCourses() {
        List<Course> courses = courseRepository.findAll();
        return ResponseEntity.ok(courses);
    }

    // 获取单个课程
    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Integer id) {
        Course course = courseRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (course == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(course);
    }

    // 创建课程
    @PostMapping
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        // 获取当前登录用户作为教师
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User teacher = userRepository.findByUsername(username);
        course.setTeacher(teacher);

        Course savedCourse = courseRepository.save(course);
        return ResponseEntity.ok(savedCourse);
    }

    // 更新课程
    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Integer id, @RequestBody Course course) {
        Course existingCourse = courseRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (existingCourse == null) {
            return ResponseEntity.notFound().build();
        }

        // 更新课程信息
        existingCourse.setCourseName(Objects.requireNonNull(course.getCourseName()));
        existingCourse.setCourseCode(Objects.requireNonNull(course.getCourseCode()));
        existingCourse.setCredits(Objects.requireNonNull(course.getCredits()));
        if (course.getTeacher() != null) {
            existingCourse.setTeacher(course.getTeacher());
        }

        Course updatedCourse = courseRepository.save(existingCourse);
        return ResponseEntity.ok(updatedCourse);
    }

    // 删除课程
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Integer id) {
        Course course = courseRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (course == null) {
            return ResponseEntity.notFound().build();
        }
        courseRepository.delete(course);
        return ResponseEntity.noContent().build();
    }

    // 获取教师的课程
    @GetMapping("/teacher")
    public ResponseEntity<List<Course>> getTeacherCourses() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User teacher = userRepository.findByUsername(username);

        List<Course> courses = courseRepository.findByTeacherId(teacher.getId());
        return ResponseEntity.ok(courses);
    }

}
