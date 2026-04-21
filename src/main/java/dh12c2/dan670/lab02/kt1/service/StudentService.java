package dh12c2.dan670.lab02.kt1.service;

import dh12c2.dan670.lab02.kt1.entity.Student;
import dh12c2.dan670.lab02.kt1.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    private StudentRepository studentRepository;
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(String id) {
        return studentRepository.findById(id);
    }

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Optional<Student> updateStudent(String id, Student student) {
        return studentRepository.findById(id).map(existing -> {
            existing.setName(student.getName());
            existing.setBirthdate(student.getBirthdate());
            existing.setClass_(student.getClass_());
            existing.setDepartment(student.getDepartment());
            return studentRepository.save(existing);
        });
    }

    public boolean deleteStudent(String id) {
        return studentRepository.findById(id).map(u -> {
            studentRepository.delete(u);
            return true;
        }).orElse(false);
    }
}
