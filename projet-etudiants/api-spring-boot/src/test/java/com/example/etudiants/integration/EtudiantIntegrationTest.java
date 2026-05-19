package com.example.etudiants.integration;

import com.example.etudiants.entity.Etudiant;
import com.example.etudiants.repository.EtudiantRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class EtudiantIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres =
            new PostgreSQLContainer<>("postgres:15")
                    .withDatabaseName("testdb")
                    .withUsername("test")
                    .withPassword("test");

    @DynamicPropertySource
    static void configureProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
        registry.add("spring.cache.type", () -> "none");
        registry.add("eureka.client.enabled", () -> "false");
    }

    @Autowired
    private EtudiantRepository repository;

    @Test
    void shouldPersistAndRetrieveEtudiant() {
        Etudiant e = new Etudiant();
        e.setNom("Test Integration");
        e.setCin("99999999");
        e.setDateNaissance(LocalDate.of(2000, 1, 1));
        e.setEmail("test@test.com");
        e.setAnneePremiereInscription(2020);

        repository.save(e);

        assertThat(repository.findAll()).isNotEmpty();
        assertThat(repository.findAll().stream()
                .anyMatch(et -> "Test Integration".equals(et.getNom()))).isTrue();
    }

    @Test
    void shouldFindByAnneeInscription() {
        Etudiant e = new Etudiant();
        e.setNom("Annee Test");
        e.setCin("88888888");
        e.setDateNaissance(LocalDate.of(2001, 5, 10));
        e.setEmail("annee@test.com");
        e.setAnneePremiereInscription(2019);
        repository.save(e);

        assertThat(repository.findByAnneePremiereInscription(2019)).isNotEmpty();
    }
}
