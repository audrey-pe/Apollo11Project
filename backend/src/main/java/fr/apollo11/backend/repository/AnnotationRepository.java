package fr.apollo11.backend.repository;

import fr.apollo11.backend.entity.Annotation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnnotationRepository extends JpaRepository<Annotation, Long> {

    List<Annotation> findByRecordingName(String recordingName);
}
