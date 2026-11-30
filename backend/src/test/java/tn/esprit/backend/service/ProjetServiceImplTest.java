package tn.esprit.backend.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.entity.Projet;
import tn.esprit.backend.repository.ProjetRepository;
import tn.esprit.backend.service.impl.ProjetServiceImpl;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjetServiceImplTest {

    @Mock
    ProjetRepository projetRepository;

    @InjectMocks
    ProjetServiceImpl projetService;

    private Projet projet(Long id) {
        Projet p = new Projet();
        p.setId(id);
        p.setSujet("Application DevOps");
        return p;
    }

    @Test
    void addProjet() {
        Projet p = projet(null);
        when(projetRepository.save(p)).thenReturn(projet(1L));

        assertEquals(1L, projetService.addProjet(p).getId());
    }

    @Test
    void updateProjet() {
        Projet p = projet(1L);
        when(projetRepository.save(p)).thenReturn(p);

        assertEquals("Application DevOps", projetService.updateProjet(p).getSujet());
    }

    @Test
    void deleteProjet() {
        projetService.deleteProjet(1L);

        verify(projetRepository).deleteById(1L);
    }

    @Test
    void getProjetById() {
        when(projetRepository.findById(1L)).thenReturn(Optional.of(projet(1L)));

        assertNotNull(projetService.getProjetById(1L));
    }

    @Test
    void getAllProjets() {
        when(projetRepository.findAll()).thenReturn(List.of(projet(1L), projet(2L)));

        assertEquals(2, projetService.getAllProjets().size());
    }
}
