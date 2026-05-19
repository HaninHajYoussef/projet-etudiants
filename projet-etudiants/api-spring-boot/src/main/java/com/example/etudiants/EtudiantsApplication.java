package com.example.etudiants;

import com.example.etudiants.entity.Departement;
import com.example.etudiants.entity.Etudiant;
import com.example.etudiants.repository.DepartementRepository;
import com.example.etudiants.repository.EtudiantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;

@SpringBootApplication
public class EtudiantsApplication {

    public static void main(String[] args) {
        SpringApplication.run(EtudiantsApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(EtudiantRepository etudiantRepo, DepartementRepository deptRepo) {
        return args -> {
            if (deptRepo.count() == 0) {
                Departement info = deptRepo.save(new Departement(null, "Informatique"));
                Departement gestion = deptRepo.save(new Departement(null, "Gestion"));
                Departement maths = deptRepo.save(new Departement(null, "Mathématiques"));

                etudiantRepo.save(new Etudiant(null, "12345678", "Ahmed Ben Ali",
                        LocalDate.of(2001, 3, 15), "ahmed@example.com", 2020, info));
                etudiantRepo.save(new Etudiant(null, "23456789", "Sarra Trabelsi",
                        LocalDate.of(2002, 7, 22), "sarra@example.com", 2021, gestion));
                etudiantRepo.save(new Etudiant(null, "34567890", "Mohamed Karim",
                        LocalDate.of(2000, 11, 5), "karim@example.com", 2019, maths));
                etudiantRepo.save(new Etudiant(null, "45678901", "Fatma Bouzid",
                        LocalDate.of(2003, 1, 30), "fatma@example.com", 2022, info));
                etudiantRepo.save(new Etudiant(null, "56789012", "Yassine Mejri",
                        LocalDate.of(2001, 9, 18), "yassine@example.com", 2020, gestion));

                System.out.println("✅ Données initiales insérées !");
            }
        };
    }
}
