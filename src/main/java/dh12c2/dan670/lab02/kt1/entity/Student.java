package dh12c2.dan670.lab02.kt1.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "students")
public class Student {
    @Id
    @Column(name = "id", nullable = false, unique = true, length = 10)
    private String id;

    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "birthdate", nullable = false, columnDefinition = "DATE")
    private LocalDate birthdate;

    @Column(name = "class", nullable = false, length = 100)
    private String class_;

    @Column(name = "department", nullable = false, length = 100)
    private String department;

    public Student() {}

    public Student(String id, String name, LocalDate birthdate, String class_, String department) {
        this.id = id;
        this.name = name;
        this.birthdate = birthdate;
        this.class_ = class_;
        this.department = department;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDate getBirthdate() {
        return birthdate;
    }

    public void setBirthdate(LocalDate birthdate) {
        this.birthdate = birthdate;
    }

    public String getClass_() {
        return class_;
    }

    public void setClass_(String class_) {
        this.class_ = class_;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }
}
