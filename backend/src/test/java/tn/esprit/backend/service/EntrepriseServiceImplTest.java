package tn.esprit.backend.service;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.backend.entity.Entreprise;
import tn.esprit.backend.repository.EntrepriseRepository;
import tn.esprit.backend.service.impl.EntrepriseServiceImpl;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EntrepriseServiceImplTest {

    @Mock
    EntrepriseRepository entrepriseRepository;

    @InjectMocks
    EntrepriseServiceImpl entrepriseService;

    private Entreprise entreprise(Long id) {
        Entreprise e = new Entreprise();
        e.setId(id);
        e.setNom("Esprit");
        e.setAdresse("Tunis");
        return e;
    }

    @Test
    void addEntreprise() {
        Entreprise e = entreprise(null);
        when(entrepriseRepository.save(e)).thenReturn(entreprise(1L));

        Entreprise result = entrepriseService.addEntreprise(e);

        assertEquals(1L, result.getId());
        verify(entrepriseRepository).save(e);
    }

    @Test
    void updateEntreprise() {
        Entreprise e = entreprise(1L);
        when(entrepriseRepository.save(e)).thenReturn(e);

        assertEquals("Esprit", entrepriseService.updateEntreprise(e).getNom());
    }

    @Test
    void deleteEntreprise() {
        entrepriseService.deleteEntreprise(1L);

        verify(entrepriseRepository).deleteById(1L);
    }

    @Test
    void getEntrepriseByIdTrouvee() {
        when(entrepriseRepository.findById(1L)).thenReturn(Optional.of(entreprise(1L)));

        assertNotNull(entrepriseService.getEntrepriseById(1L));
    }

    @Test
    void getEntrepriseByIdIntrouvable() {
        when(entrepriseRepository.findById(99L)).thenReturn(Optional.empty());

        assertNull(entrepriseService.getEntrepriseById(99L));
    }

    @Test
    void getAllEntreprises() {
        when(entrepriseRepository.findAll()).thenReturn(List.of(entreprise(1L), entreprise(2L)));

        assertEquals(2, entrepriseService.getAllEntreprises().size());
    }
}
