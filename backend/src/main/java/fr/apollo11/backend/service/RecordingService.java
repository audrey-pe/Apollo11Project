package fr.apollo11.backend.service;

import tools.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Service
public class RecordingService implements CommandLineRunner {

    private static final Logger logger =
            LoggerFactory.getLogger(RecordingService.class);

    private final RestClient restClient = RestClient.create();

    public List<String> getMp3Recordings() {
        JsonNode response = restClient.get()
                .uri("https://archive.org/metadata/Apollo11Audio")
                .retrieve()
                .body(JsonNode.class);

        List<String> recordings = new ArrayList<>();

        if (response == null) {
            logger.error("No response received from Internet Archive.");
            return recordings;
        }

        JsonNode files = response.path("files");

        for (JsonNode file : files) {
            String name = file.path("name").asText();

            if (name.toLowerCase().endsWith(".mp3")) {
                recordings.add(name);
            }
        }

        return recordings;
    }

    @Override
    public void run(String... args) {
        List<String> recordings = getMp3Recordings();

        logger.info("Found {} MP3 recordings on Internet Archive.",
                recordings.size());
    }
}