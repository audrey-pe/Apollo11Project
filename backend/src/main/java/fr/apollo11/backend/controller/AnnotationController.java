package fr.apollo11.backend.controller;

import fr.apollo11.backend.entity.Annotation;
import fr.apollo11.backend.service.AnnotationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/annotations")
@CrossOrigin(origins = "http://localhost:5173")
public class AnnotationController {

    private final AnnotationService annotationService;

    public AnnotationController(AnnotationService annotationService) {
        this.annotationService = annotationService;
    }

    @GetMapping
    public List<Annotation> getAnnotations(
            @RequestParam String recordingName) {
        return annotationService.getAnnotations(recordingName);
    }

    @PostMapping
    public Annotation createAnnotation(@RequestBody Annotation annotation) {
        return annotationService.createAnnotation(annotation);
    }

    @DeleteMapping("/{id}")
    public void deleteAnnotation(@PathVariable Long id) {
        annotationService.deleteAnnotation(id);
    }
}
