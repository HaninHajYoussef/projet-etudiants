package com.example.grading.service;

import com.example.grading.client.EtudiantClient;
import com.example.grading.dto.NoteDTO;
import com.example.grading.entity.Note;
import com.example.grading.exception.ResourceNotFoundException;
import com.example.grading.mapper.NoteMapper;
import com.example.grading.repository.NoteRepository;
import feign.FeignException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final NoteMapper noteMapper;
    private final EtudiantClient etudiantClient;

    public List<NoteDTO> findAll() {
        return noteRepository.findAll().stream()
                .map(noteMapper::toDTO)
                .collect(Collectors.toList());
    }

    public List<NoteDTO> findByStudentId(Long studentId) {
        return noteRepository.findByStudentId(studentId).stream()
                .map(noteMapper::toDTO)
                .collect(Collectors.toList());
    }

    public NoteDTO findById(Long id) {
        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note non trouvée avec id : " + id));
        return noteMapper.toDTO(note);
    }

    public NoteDTO save(NoteDTO dto) {
        // Vérifier que l'étudiant existe via Feign
        try {
            etudiantClient.getEtudiantById(dto.getStudentId());
        } catch (FeignException.NotFound e) {
            throw new ResourceNotFoundException("Étudiant non trouvé avec id : " + dto.getStudentId());
        }
        Note note = noteMapper.toEntity(dto);
        return noteMapper.toDTO(noteRepository.save(note));
    }

    public NoteDTO update(Long id, NoteDTO dto) {
        noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note non trouvée avec id : " + id));
        dto.setId(id);
        return save(dto);
    }

    public void delete(Long id) {
        noteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Note non trouvée avec id : " + id));
        noteRepository.deleteById(id);
    }
}
