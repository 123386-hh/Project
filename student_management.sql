-- 学生成绩管理系统数据库结构

-- 创建数据库
CREATE DATABASE IF NOT EXISTS XSCJGLxt;

USE XSCJGLxt;

-- 角色表
CREATE TABLE roles (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20) NOT NULL UNIQUE,
    description VARCHAR(100)
);

-- 插入角色数据
INSERT INTO roles (name, description) VALUES
('ADMIN', '管理员'),
('TEACHER', '教师'),
('STUDENT', '学生');

-- 用户表
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(20) NOT NULL UNIQUE, -- 学工号/学号
    password VARCHAR(100) NOT NULL,
    name VARCHAR(50) NOT NULL,
    role_id INT NOT NULL,
    class_id INT NULL, -- 学生所属班级
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- 班级表
CREATE TABLE classes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    class_name VARCHAR(50) NOT NULL UNIQUE,
    grade VARCHAR(20) NOT NULL
);

-- 修改用户表，添加班级外键
ALTER TABLE users ADD FOREIGN KEY (class_id) REFERENCES classes(id);

-- 课程表
CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(100) NOT NULL,
    credits DECIMAL(3,1) NOT NULL,
    teacher_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- 课程表管理
CREATE TABLE course_schedules (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    class_id INT NOT NULL,
    teacher_id INT NOT NULL,
    day_of_week INT NOT NULL, -- 1-7 表示周一到周日
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    classroom VARCHAR(50) NOT NULL,
    FOREIGN KEY (course_id) REFERENCES courses(id),
    FOREIGN KEY (class_id) REFERENCES classes(id),
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- 成绩表
CREATE TABLE scores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    score DECIMAL(5,1) NOT NULL,
    grade VARCHAR(10),
    gpa DECIMAL(3,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id),
    UNIQUE KEY unique_student_course (student_id, course_id)
);

-- 插入管理员账号
INSERT INTO users (username, password, name, role_id) VALUES
('2022001', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '管理员', 1);

-- 插入示例数据
INSERT INTO classes (class_name, grade) VALUES
('2025级1班', '2025'),
('2025级2班', '2025');

-- 插入示例教师
INSERT INTO users (username, password, name, role_id) VALUES
('2022002', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '张老师', 2),
('2022003', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '李老师', 2);

-- 插入示例学生
INSERT INTO users (username, password, name, role_id, class_id) VALUES
('20250101', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '小明', 3, 1),
('20250102', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '小红', 3, 1),
('20250201', '$2a$10$e1X6eY3Z4A5B6C7D8E9F0', '小刚', 3, 2);

-- 插入示例课程
INSERT INTO courses (course_code, course_name, credits, teacher_id) VALUES
('CS001', '计算机基础', 3.0, 2),
('CS002', '数据结构', 4.0, 3),
('MA001', '高等数学', 4.0, 2);

-- 插入示例课程表
INSERT INTO course_schedules (course_id, class_id, teacher_id, day_of_week, start_time, end_time, classroom) VALUES
(1, 1, 2, 1, '08:00:00', '09:40:00', 'A101'),
(2, 1, 3, 2, '10:00:00', '11:40:00', 'A102'),
(3, 1, 2, 3, '14:00:00', '15:40:00', 'A103'),
(1, 2, 2, 1, '10:00:00', '11:40:00', 'A101'),
(2, 2, 3, 2, '14:00:00', '15:40:00', 'A102'),
(3, 2, 2, 3, '08:00:00', '09:40:00', 'A103');

-- 插入示例成绩
INSERT INTO scores (student_id, course_id, score, grade, gpa) VALUES
(4, 1, 85, 'A', 3.5),
(4, 2, 78, 'B', 3.0),
(4, 3, 92, 'A', 4.0),
(5, 1, 65, 'C', 2.0),
(5, 2, 58, 'D', 1.0),
(5, 3, 72, 'B', 2.5),
(6, 1, 90, 'A', 4.0),
(6, 2, 88, 'A', 3.7),
(6, 3, 76, 'B', 2.8);
