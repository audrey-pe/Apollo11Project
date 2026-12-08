package fr.apollo11.backend.controller;

import fr.apollo11.backend.service.RecordingService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class RecordingController {

    private final RecordingService recordingService;

    public RecordingController(RecordingService recordingService) {
        this.recordingService = recordingService;
    }

    @GetMapping("/api/recordings")
    public List<String> getRecordings() {
        return recordingService.getMp3Recordings();
    }
}
