package fr.apollo11.backend.service;

import fr.apollo11.backend.entity.Annotation;
import fr.apollo11.backend.repository.AnnotationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AnnotationService {

    private final AnnotationRepository annotationRepository;

    public AnnotationService(AnnotationRepository annotationRepository) {
        this.annotationRepository = annotationRepository;
    }

    public List<Annotation> getAnnotations(String recordingName) {
        return annotationRepository.findByRecordingName(recordingName);
    }

    public Annotation createAnnotation(Annotation annotation) {
        return annotationRepository.save(annotation);
    }

    public void deleteAnnotation(Long id) {
        annotationRepository.deleteById(id);
    }
}
