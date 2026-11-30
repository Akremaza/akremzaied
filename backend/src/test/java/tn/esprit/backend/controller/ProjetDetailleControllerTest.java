package tn.esprit.backend.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.dto.ProjetDetailleDTO;
import tn.esprit.backend.entity.ProjetDetaille;
import tn.esprit.backend.service.IProjetDetailleService;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjetDetailleControllerTest {

    @Mock
    IProjetDetailleService projetDetailleService;

    @InjectMocks
    ProjetDetailleController projetDetailleController;

    private final ProjetDetailleDTO dto = new ProjetDetailleDTO(
            1L, "Pipeline CI/CD", "Spring Boot", 1500.0, LocalDate.of(2026, 12, 1));

    @Test
    void addProjetDetailleConvertitLeDto() {
        when(projetDetailleService.addProjetDetaille(any(ProjetDetaille.class))).thenAnswer(inv -> inv.getArgument(0));

        ProjetDetaille result = projetDetailleController.addProjetDetaille(dto);

        assertEquals("Pipeline CI/CD", result.getDescription());
        assertEquals(1500.0, result.getCoutProvisoire());
        assertEquals(LocalDate.of(2026, 12, 1), result.getDateDebut());
    }

    @Test
    void updateProjetDetaille() {
        when(projetDetailleService.updateProjetDetaille(any(ProjetDetaille.class))).thenAnswer(inv -> inv.getArgument(0));

        assertEquals("Spring Boot", projetDetailleController.updateProjetDetaille(dto).getTechnologie());
    }

    @Test
    void deleteProjetDetaille() {
        projetDetailleController.deleteProjetDetaille(1L);

        verify(projetDetailleService).deleteProjetDetaille(1L);
    }

    @Test
    void getProjetDetailleById() {
        when(projetDetailleService.getProjetDetailleById(1L)).thenReturn(dto.toEntity());

        assertNotNull(projetDetailleController.getProjetDetailleById(1L));
    }

    @Test
    void getAllProjetsDetailles() {
        when(projetDetailleService.getAllProjetsDetailles()).thenReturn(List.of(dto.toEntity()));

        assertEquals(1, projetDetailleController.getAllProjetsDetailles().size());
    }

    @Test
    void getProjetDetaillesByProjet() {
        when(projetDetailleService.getProjetDetaillesByProjet(3L)).thenReturn(List.of(dto.toEntity()));

        assertEquals(1, projetDetailleController.getProjetDetaillesByProjet(3L).size());
    }

    @Test
    void assignProjetDetailleToProjet() {
        when(projetDetailleService.assignProjetDetailleToProjet(1L, 3L)).thenReturn(dto.toEntity());

        assertNotNull(projetDetailleController.assignProjetDetailleToProjet(1L, 3L));
    }
}
