package dh12c2.dan670.lab02.kt1.repository;

import dh12c2.dan670.lab02.kt1.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, String> {
}
