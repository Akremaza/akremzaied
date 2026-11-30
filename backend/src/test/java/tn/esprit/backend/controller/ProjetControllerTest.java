package tn.esprit.backend.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.dto.ProjetDTO;
import tn.esprit.backend.entity.Projet;
import tn.esprit.backend.service.IProjetService;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjetControllerTest {

    @Mock
    IProjetService projetService;

    @InjectMocks
    ProjetController projetController;

    private final ProjetDTO dto = new ProjetDTO(1L, "Application DevOps");

    @Test
    void addProjet() {
        when(projetService.addProjet(any(Projet.class))).thenAnswer(inv -> inv.getArgument(0));

        assertEquals("Application DevOps", projetController.addProjet(dto).getSujet());
    }

    @Test
    void updateProjet() {
        when(projetService.updateProjet(any(Projet.class))).thenAnswer(inv -> inv.getArgument(0));

        assertEquals(1L, projetController.updateProjet(dto).getId());
    }

    @Test
    void deleteProjet() {
        projetController.deleteProjet(1L);

        verify(projetService).deleteProjet(1L);
    }

    @Test
    void getProjetById() {
        when(projetService.getProjetById(1L)).thenReturn(dto.toEntity());

        assertNotNull(projetController.getProjetById(1L));
    }

    @Test
    void getAllProjets() {
        when(projetService.getAllProjets()).thenReturn(List.of(dto.toEntity()));

        assertEquals(1, projetController.getAllProjets().size());
    }
}
