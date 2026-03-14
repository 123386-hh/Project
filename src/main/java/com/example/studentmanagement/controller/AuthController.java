package com.example.studentmanagement.controller;

import com.example.studentmanagement.dto.LoginRequest;
import com.example.studentmanagement.dto.LoginResponse;
import com.example.studentmanagement.dto.RegisterRequest;
import com.example.studentmanagement.entity.Class;
import com.example.studentmanagement.entity.Role;
import com.example.studentmanagement.entity.User;
import com.example.studentmanagement.repository.ClassRepository;
import com.example.studentmanagement.repository.RoleRepository;
import com.example.studentmanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.regex.Pattern;
import java.util.Objects;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private ClassRepository classRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getUsername(),
                            loginRequest.getPassword()
                    )
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            User user = userRepository.findByUsername(loginRequest.getUsername());
            LoginResponse response = new LoginResponse();
            response.setSuccess(true);
            response.setMessage("Login successful");

            LoginResponse.UserInfo userInfo = new LoginResponse.UserInfo();
            userInfo.setUsername(user.getUsername());
            userInfo.setName(user.getName());
            userInfo.setRole(user.getRole().getName());
            if (user.getClassEntity() != null) {
                userInfo.setClassId(user.getClassEntity().getId());
                userInfo.setClassName(user.getClassEntity().getClassName());
            }
            response.setUserInfo(userInfo);

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            LoginResponse response = new LoginResponse();
            response.setSuccess(false);
            response.setMessage("Invalid username or password");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
    }

    @PostMapping("/register")
    public ResponseEntity<LoginResponse> register(@RequestBody RegisterRequest registerRequest) {
        // Validate username format
        if (!validateUsername(registerRequest.getUsername(), registerRequest.getRole())) {
            LoginResponse response = new LoginResponse();
            response.setSuccess(false);
            response.setMessage("Invalid username format");
            return ResponseEntity.badRequest().body(response);
        }

        // Check if username already exists
        if (userRepository.findByUsername(registerRequest.getUsername()) != null) {
            LoginResponse response = new LoginResponse();
            response.setSuccess(false);
            response.setMessage("Username already exists");
            return ResponseEntity.badRequest().body(response);
        }

        // Create new user
        User user = new User();
        user.setUsername(registerRequest.getUsername());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setName(registerRequest.getName());

        // Set role
        Role role = roleRepository.findByName(registerRequest.getRole());
        if (role == null) {
            LoginResponse response = new LoginResponse();
            response.setSuccess(false);
            response.setMessage("Invalid role");
            return ResponseEntity.badRequest().body(response);
        }
        user.setRole(role);

        // Set class for students
        if ("STUDENT".equals(registerRequest.getRole()) && registerRequest.getClassId() != null) {
            Class classEntity = classRepository.findById(Objects.requireNonNull(registerRequest.getClassId())).orElse(null);
            if (classEntity == null) {
                LoginResponse response = new LoginResponse();
                response.setSuccess(false);
                response.setMessage("Invalid class");
                return ResponseEntity.badRequest().body(response);
            }
            user.setClassEntity(classEntity);
        }

        userRepository.save(user);

        LoginResponse response = new LoginResponse();
        response.setSuccess(true);
        response.setMessage("Registration successful");

        LoginResponse.UserInfo userInfo = new LoginResponse.UserInfo();
        userInfo.setUsername(user.getUsername());
        userInfo.setName(user.getName());
        userInfo.setRole(user.getRole().getName());
        if (user.getClassEntity() != null) {
            userInfo.setClassId(user.getClassEntity().getId());
            userInfo.setClassName(user.getClassEntity().getClassName());
        }
        response.setUserInfo(userInfo);

        return ResponseEntity.ok(response);
    }

    private boolean validateUsername(String username, String role) {
        if ("TEACHER".equals(role)) {
            // Teacher: 2022开头
            return Pattern.matches("^2022\\d{3}$", username);
        } else if ("STUDENT".equals(role)) {
            // Student: 2025开头，格式：2025+班级+序号
            return Pattern.matches("^2025\\d{4}$", username);
        }
        return false;
    }

}
