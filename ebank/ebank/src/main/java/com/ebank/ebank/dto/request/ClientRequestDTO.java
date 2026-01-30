package com.ebank.ebank.dto.request;


import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter @Setter
public class ClientRequestDTO {

    private String nom;
    private String prenom;
    private String numeroIdentite;
    private LocalDate dateNaissance;
    private String email;
    private String adressePostale;
}
