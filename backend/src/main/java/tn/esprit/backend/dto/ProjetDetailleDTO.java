package tn.esprit.backend.dto;

import tn.esprit.backend.entity.ProjetDetaille;

import java.time.LocalDate;

public record ProjetDetailleDTO(Long id, String description, String technologie,
                                Double coutProvisoire, LocalDate dateDebut) {

    public ProjetDetaille toEntity() {
        ProjetDetaille projetDetaille = new ProjetDetaille();
        projetDetaille.setId(id);
        projetDetaille.setDescription(description);
        projetDetaille.setTechnologie(technologie);
        projetDetaille.setCoutProvisoire(coutProvisoire);
        projetDetaille.setDateDebut(dateDebut);
        return projetDetaille;
    }
}
