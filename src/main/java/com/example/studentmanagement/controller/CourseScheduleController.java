package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.CourseSchedule;
import com.example.studentmanagement.entity.User;
import com.example.studentmanagement.repository.CourseScheduleRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/schedules")
public class CourseScheduleController {

    @Autowired
    private CourseScheduleRepository courseScheduleRepository;

    @Autowired
    private UserRepository userRepository;

    // 获取所有课程表
    @GetMapping
    public ResponseEntity<List<CourseSchedule>> getSchedules() {
        List<CourseSchedule> schedules = courseScheduleRepository.findAll();
        return ResponseEntity.ok(schedules);
    }

    // 获取单个课程表
    @GetMapping("/{id}")
    public ResponseEntity<CourseSchedule> getScheduleById(@PathVariable Integer id) {
        CourseSchedule schedule = courseScheduleRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (schedule == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(schedule);
    }

    // 创建课程表
    @PostMapping
    public ResponseEntity<CourseSchedule> createSchedule(@RequestBody CourseSchedule schedule) {
        if (schedule == null) {
            return ResponseEntity.badRequest().build();
        }
        CourseSchedule savedSchedule = courseScheduleRepository.save(schedule);
        return ResponseEntity.ok(savedSchedule);
    }

    // 更新课程表
    @PutMapping("/{id}")
    public ResponseEntity<CourseSchedule> updateSchedule(@PathVariable Integer id, @RequestBody CourseSchedule schedule) {
        CourseSchedule existingSchedule = courseScheduleRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (existingSchedule == null || schedule == null) {
            return ResponseEntity.notFound().build();
        }

        // 更新课程表信息
        existingSchedule.setCourse(Objects.requireNonNull(schedule.getCourse()));
        existingSchedule.setClassEntity(Objects.requireNonNull(schedule.getClassEntity()));
        existingSchedule.setTeacher(Objects.requireNonNull(schedule.getTeacher()));
        existingSchedule.setDayOfWeek(Objects.requireNonNull(schedule.getDayOfWeek()));
        existingSchedule.setStartTime(Objects.requireNonNull(schedule.getStartTime()));
        existingSchedule.setEndTime(Objects.requireNonNull(schedule.getEndTime()));
        existingSchedule.setClassroom(Objects.requireNonNull(schedule.getClassroom()));

        CourseSchedule updatedSchedule = courseScheduleRepository.save(existingSchedule);
        return ResponseEntity.ok(updatedSchedule);
    }

    // 删除课程表
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSchedule(@PathVariable Integer id) {
        CourseSchedule schedule = courseScheduleRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (schedule == null) {
            return ResponseEntity.notFound().build();
        }
        courseScheduleRepository.delete(schedule);
        return ResponseEntity.noContent().build();
    }

    // 获取教师的课程表
    @GetMapping("/teacher")
    public ResponseEntity<List<CourseSchedule>> getTeacherSchedules() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User teacher = userRepository.findByUsername(username);

        List<CourseSchedule> schedules = courseScheduleRepository.findByTeacherId(teacher.getId());
        return ResponseEntity.ok(schedules);
    }

    // 获取班级的课程表
    @GetMapping("/class/{classId}")
    public ResponseEntity<List<CourseSchedule>> getClassSchedules(@PathVariable Integer classId) {
        List<CourseSchedule> schedules = courseScheduleRepository.findByClassEntityId(classId);
        return ResponseEntity.ok(schedules);
    }

}
