package com.example.studentmanagement.entity;

import lombok.Data;
import javax.persistence.*;

@Data
@Entity
@Table(name = "classes")
public class Class {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "class_name", nullable = false, unique = true)
    private String className;

    @Column(name = "grade", nullable = false)
    private String grade;

}
