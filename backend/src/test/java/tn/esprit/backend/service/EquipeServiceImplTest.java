package tn.esprit.backend.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.entity.Equipe;
import tn.esprit.backend.entity.Projet;
import tn.esprit.backend.repository.EntrepriseRepository;
import tn.esprit.backend.repository.EquipeRepository;
import tn.esprit.backend.repository.ProjetRepository;
import tn.esprit.backend.service.impl.EquipeServiceImpl;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EquipeServiceImplTest {

    @Mock
    EquipeRepository equipeRepository;

    @Mock
    EntrepriseRepository entrepriseRepository;

    @Mock
    ProjetRepository projetRepository;

    @InjectMocks
    EquipeServiceImpl equipeService;

    private Equipe equipe(Long id) {
        Equipe e = new Equipe();
        e.setId(id);
        e.setNom("Equipe A");
        e.setSpecialite("Backend");
        e.setProjets(new ArrayList<>());
        return e;
    }

    @Test
    void addEquipe() {
        Equipe e = equipe(null);
        when(equipeRepository.save(e)).thenReturn(equipe(1L));

        assertEquals(1L, equipeService.addEquipe(e).getId());
    }

    @Test
    void updateEquipe() {
        Equipe e = equipe(1L);
        when(equipeRepository.save(e)).thenReturn(e);

        assertEquals("Backend", equipeService.updateEquipe(e).getSpecialite());
    }

    @Test
    void deleteEquipe() {
        equipeService.deleteEquipe(1L);

        verify(equipeRepository).deleteById(1L);
    }

    @Test
    void getEquipeById() {
        when(equipeRepository.findById(1L)).thenReturn(Optional.of(equipe(1L)));

        assertNotNull(equipeService.getEquipeById(1L));
    }

    @Test
    void getAllEquipes() {
        when(equipeRepository.findAll()).thenReturn(List.of(equipe(1L)));

        assertEquals(1, equipeService.getAllEquipes().size());
    }

    @Test
    void getEquipesByEntreprise() {
        when(equipeRepository.findByEntrepriseId(5L)).thenReturn(List.of(equipe(1L), equipe(2L)));

        assertEquals(2, equipeService.getEquipesByEntreprise(5L).size());
    }

    @Test
    void assignEquipeToEntreprise() {
        Equipe e = equipe(1L);
        Entreprise entreprise = new Entreprise();
        entreprise.setId(5L);
        when(equipeRepository.findById(1L)).thenReturn(Optional.of(e));
        when(entrepriseRepository.findById(5L)).thenReturn(Optional.of(entreprise));
        when(equipeRepository.save(any(Equipe.class))).thenAnswer(inv -> inv.getArgument(0));

        Equipe result = equipeService.assignEquipeToEntreprise(1L, 5L);

        assertEquals(5L, result.getEntreprise().getId());
    }

    @Test
    void assignEquipeToProjet() {
        Equipe e = equipe(1L);
        Projet projet = new Projet();
        projet.setId(7L);
        when(equipeRepository.findById(1L)).thenReturn(Optional.of(e));
        when(projetRepository.findById(7L)).thenReturn(Optional.of(projet));
        when(equipeRepository.save(any(Equipe.class))).thenAnswer(inv -> inv.getArgument(0));

        Equipe result = equipeService.assignEquipeToProjet(1L, 7L);

        assertEquals(1, result.getProjets().size());
        assertEquals(7L, result.getProjets().get(0).getId());
    }
}
