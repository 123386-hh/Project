package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Class;
import com.example.studentmanagement.entity.Role;
import com.example.studentmanagement.entity.User;
import com.example.studentmanagement.repository.ClassRepository;
import com.example.studentmanagement.repository.RoleRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private ClassRepository classRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // 获取所有用户
    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }

    // 根据角色获取用户
    @GetMapping("/users/role/{roleId}")
    public ResponseEntity<List<User>> getUsersByRole(@PathVariable Integer roleId) {
        List<User> users = userRepository.findByRoleId(roleId);
        return ResponseEntity.ok(users);
    }

    // 获取单个用户
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Integer id) {
        User user = userRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user);
    }

    // 创建用户
    @PostMapping("/users")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        // 加密密码
        user.setPassword(passwordEncoder.encode(Objects.requireNonNull(user.getPassword())));
        User savedUser = userRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }

    // 更新用户
    @PutMapping("/users/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Integer id, @RequestBody User user) {
        User existingUser = userRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (existingUser == null) {
            return ResponseEntity.notFound().build();
        }

        // 更新用户信息
        existingUser.setName(Objects.requireNonNull(user.getName()));
        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            existingUser.setPassword(passwordEncoder.encode(user.getPassword()));
        }
        if (user.getRole() != null) {
            existingUser.setRole(user.getRole());
        }
        if (user.getClassEntity() != null) {
            existingUser.setClassEntity(user.getClassEntity());
        }

        User updatedUser = userRepository.save(existingUser);
        return ResponseEntity.ok(updatedUser);
    }

    // 删除用户
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        User user = userRepository.findById(Objects.requireNonNull(id)).orElse(null);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        userRepository.delete(user);
        return ResponseEntity.noContent().build();
    }

    // 获取所有班级
    @GetMapping("/classes")
    public ResponseEntity<List<Class>> getClasses() {
        List<Class> classes = classRepository.findAll();
        return ResponseEntity.ok(classes);
    }

    // 创建班级
    @PostMapping("/classes")
    public ResponseEntity<Class> createClass(@RequestBody Class classEntity) {
        if (classEntity == null) {
            return ResponseEntity.badRequest().build();
        }
        Class savedClass = classRepository.save(classEntity);
        return ResponseEntity.ok(savedClass);
    }

    // 获取所有角色
    @GetMapping("/roles")
    public ResponseEntity<List<Role>> getRoles() {
        List<Role> roles = roleRepository.findAll();
        return ResponseEntity.ok(roles);
    }

}
