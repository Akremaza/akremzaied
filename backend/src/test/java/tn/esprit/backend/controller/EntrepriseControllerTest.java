package tn.esprit.backend.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.dto.EntrepriseDTO;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.service.IEntrepriseService;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EntrepriseControllerTest {

    @Mock
    IEntrepriseService entrepriseService;

    @InjectMocks
    EntrepriseController entrepriseController;

    private final EntrepriseDTO dto = new EntrepriseDTO(1L, "Esprit", "Tunis");

    @Test
    void addEntrepriseConvertitLeDto() {
        when(entrepriseService.addEntreprise(any(Entreprise.class))).thenAnswer(inv -> inv.getArgument(0));

        Entreprise result = entrepriseController.addEntreprise(dto);

        assertEquals("Esprit", result.getNom());
        assertEquals("Tunis", result.getAdresse());
    }

    @Test
    void updateEntreprise() {
        when(entrepriseService.updateEntreprise(any(Entreprise.class))).thenAnswer(inv -> inv.getArgument(0));

        assertEquals(1L, entrepriseController.updateEntreprise(dto).getId());
    }

    @Test
    void deleteEntreprise() {
        entrepriseController.deleteEntreprise(1L);

        verify(entrepriseService).deleteEntreprise(1L);
    }

    @Test
    void getEntrepriseById() {
        when(entrepriseService.getEntrepriseById(1L)).thenReturn(dto.toEntity());

        assertEquals("Esprit", entrepriseController.getEntrepriseById(1L).getNom());
    }

    @Test
    void getAllEntreprises() {
        when(entrepriseService.getAllEntreprises()).thenReturn(List.of(dto.toEntity()));

        assertEquals(1, entrepriseController.getAllEntreprises().size());
    }
}
