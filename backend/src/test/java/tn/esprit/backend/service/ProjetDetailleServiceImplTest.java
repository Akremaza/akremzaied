package tn.esprit.backend.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.entity.Projet;
import tn.esprit.backend.entity.ProjetDetaille;
import tn.esprit.backend.repository.ProjetDetailleRepository;
import tn.esprit.backend.repository.ProjetRepository;
import tn.esprit.backend.service.impl.ProjetDetailleServiceImpl;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjetDetailleServiceImplTest {

    @Mock
    ProjetDetailleRepository projetDetailleRepository;

    @Mock
    ProjetRepository projetRepository;

    @InjectMocks
    ProjetDetailleServiceImpl projetDetailleService;

    private ProjetDetaille detail(Long id) {
        ProjetDetaille d = new ProjetDetaille();
        d.setId(id);
        d.setDescription("Pipeline CI/CD");
        d.setTechnologie("Spring Boot");
        d.setCoutProvisoire(1500.0);
        d.setDateDebut(LocalDate.of(2026, 12, 1));
        return d;
    }

    @Test
    void addProjetDetaille() {
        ProjetDetaille d = detail(null);
        when(projetDetailleRepository.save(d)).thenReturn(detail(1L));

        assertEquals(1L, projetDetailleService.addProjetDetaille(d).getId());
    }

    @Test
    void updateProjetDetaille() {
        ProjetDetaille d = detail(1L);
        when(projetDetailleRepository.save(d)).thenReturn(d);

        assertEquals("Spring Boot", projetDetailleService.updateProjetDetaille(d).getTechnologie());
    }

    @Test
    void deleteProjetDetaille() {
        projetDetailleService.deleteProjetDetaille(1L);

        verify(projetDetailleRepository).deleteById(1L);
    }

    @Test
    void getProjetDetailleById() {
        when(projetDetailleRepository.findById(1L)).thenReturn(Optional.of(detail(1L)));

        assertNotNull(projetDetailleService.getProjetDetailleById(1L));
    }

    @Test
    void getAllProjetsDetailles() {
        when(projetDetailleRepository.findAll()).thenReturn(List.of(detail(1L)));

        assertEquals(1, projetDetailleService.getAllProjetsDetailles().size());
    }

    @Test
    void getProjetDetaillesByProjet() {
        when(projetDetailleRepository.findByProjetId(3L)).thenReturn(List.of(detail(1L), detail(2L)));

        assertEquals(2, projetDetailleService.getProjetDetaillesByProjet(3L).size());
    }

    @Test
    void assignProjetDetailleToProjet() {
        ProjetDetaille d = detail(1L);
        Projet projet = new Projet();
        projet.setId(3L);
        when(projetDetailleRepository.findById(1L)).thenReturn(Optional.of(d));
        when(projetRepository.findById(3L)).thenReturn(Optional.of(projet));
        when(projetDetailleRepository.save(any(ProjetDetaille.class))).thenAnswer(inv -> inv.getArgument(0));

        ProjetDetaille result = projetDetailleService.assignProjetDetailleToProjet(1L, 3L);

        assertEquals(3L, result.getProjet().getId());
    }
}
