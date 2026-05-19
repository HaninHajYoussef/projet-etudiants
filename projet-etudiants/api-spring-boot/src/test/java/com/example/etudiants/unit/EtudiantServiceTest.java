package com.example.etudiants.unit;

import com.example.etudiants.dto.EtudiantDTO;
import com.example.etudiants.entity.Etudiant;
import com.example.etudiants.exception.ResourceNotFoundException;
import com.example.etudiants.mapper.EtudiantMapper;
import com.example.etudiants.repository.DepartementRepository;
import com.example.etudiants.repository.EtudiantRepository;
import com.example.etudiants.service.EtudiantService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EtudiantServiceTest {

    @Mock private EtudiantRepository repository;
    @Mock private DepartementRepository departementRepository;
    @Mock private EtudiantMapper mapper;
    @InjectMocks private EtudiantService service;

    @Test
    void shouldReturnAllEtudiants() {
        Etudiant e = new Etudiant();
        EtudiantDTO dto = new EtudiantDTO();
        when(repository.findAll()).thenReturn(List.of(e));
        when(mapper.toDTO(e)).thenReturn(dto);

        List<EtudiantDTO> result = service.findAll();

        assertThat(result).hasSize(1);
        verify(repository).findAll();
    }

    @Test
    void shouldThrowWhenEtudiantNotFound() {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.findById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void shouldDeleteEtudiant() {
        Etudiant e = new Etudiant();
        e.setId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(e));
        doNothing().when(repository).deleteById(1L);

        service.delete(1L);

        verify(repository).deleteById(1L);
    }

    @Test
    void shouldFilterByAnnee() {
        Etudiant e = new Etudiant();
        EtudiantDTO dto = new EtudiantDTO();
        when(repository.findByAnneePremiereInscription(2022)).thenReturn(List.of(e));
        when(mapper.toDTO(e)).thenReturn(dto);

        List<EtudiantDTO> result = service.findByAnnee(2022);

        assertThat(result).hasSize(1);
    }
}
