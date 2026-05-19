package com.example.etudiants;

import com.example.etudiants.entity.Etudiant;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

public class EtudiantStepDefinitions {

    private Etudiant etudiant;
    private int age;

    @Given("un étudiant avec la date de naissance {string}")
    public void unEtudiantAvecLaDateDeNaissance(String dateStr) {
        etudiant = new Etudiant();
        etudiant.setDateNaissance(LocalDate.parse(dateStr));
    }

    @When("on calcule son âge")
    public void onCalculeSonAge() {
        age = etudiant.age();
    }

    @Then("l'âge retourné doit être {int}")
    public void lAgeRetourneDoitEtre(int expected) {
        assertThat(age).isEqualTo(expected);
    }
}
