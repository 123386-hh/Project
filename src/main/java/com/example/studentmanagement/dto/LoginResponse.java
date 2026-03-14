package com.example.studentmanagement.dto;

import lombok.Data;

@Data
public class LoginResponse {

    private boolean success;
    private String message;
    private UserInfo userInfo;

    @Data
    public static class UserInfo {
        private String username;
        private String name;
        private String role;
        private Integer classId;
        private String className;
    }

}
