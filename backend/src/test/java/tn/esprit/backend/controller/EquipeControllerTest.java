package tn.esprit.backend.controller;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.dto.EntrepriseDTO;
import tn.esprit.backend.dto.EquipeDTO;
import tn.esprit.backend.entity.Equipe;
import tn.esprit.backend.service.IEquipeService;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EquipeControllerTest {

    @Mock
    IEquipeService equipeService;

    @InjectMocks
    EquipeController equipeController;

    private final EquipeDTO dtoAvecEntreprise =
            new EquipeDTO(1L, "Equipe A", "Backend", new EntrepriseDTO(5L, null, null));

    private final EquipeDTO dtoSansEntreprise = new EquipeDTO(2L, "Equipe B", "Frontend", null);

    @Test
    void addEquipeAvecEntreprise() {
        when(equipeService.addEquipe(any(Equipe.class))).thenAnswer(inv -> inv.getArgument(0));

        Equipe result = equipeController.addEquipe(dtoAvecEntreprise);

        assertEquals("Equipe A", result.getNom());
        assertEquals(5L, result.getEntreprise().getId());
    }

    @Test
    void updateEquipeSansEntreprise() {
        when(equipeService.updateEquipe(any(Equipe.class))).thenAnswer(inv -> inv.getArgument(0));

        Equipe result = equipeController.updateEquipe(dtoSansEntreprise);

        assertEquals("Frontend", result.getSpecialite());
        assertNull(result.getEntreprise());
    }

    @Test
    void deleteEquipe() {
        equipeController.deleteEquipe(1L);

        verify(equipeService).deleteEquipe(1L);
    }

    @Test
    void getEquipeById() {
        when(equipeService.getEquipeById(1L)).thenReturn(dtoAvecEntreprise.toEntity());

        assertEquals(1L, equipeController.getEquipeById(1L).getId());
    }

    @Test
    void getAllEquipes() {
        when(equipeService.getAllEquipes()).thenReturn(List.of(dtoSansEntreprise.toEntity()));

        assertEquals(1, equipeController.getAllEquipes().size());
    }

    @Test
    void getEquipesByEntreprise() {
        when(equipeService.getEquipesByEntreprise(5L)).thenReturn(List.of(dtoAvecEntreprise.toEntity()));

        assertEquals(1, equipeController.getEquipesByEntreprise(5L).size());
    }

    @Test
    void assignEquipeToEntreprise() {
        when(equipeService.assignEquipeToEntreprise(1L, 5L)).thenReturn(dtoAvecEntreprise.toEntity());

        assertNotNull(equipeController.assignEquipeToEntreprise(1L, 5L));
    }

    @Test
    void assignEquipeToProjet() {
        when(equipeService.assignEquipeToProjet(1L, 7L)).thenReturn(dtoSansEntreprise.toEntity());

        assertNotNull(equipeController.assignEquipeToProjet(1L, 7L));
    }
}
