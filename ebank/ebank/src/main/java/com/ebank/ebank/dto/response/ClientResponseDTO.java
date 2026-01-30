package com.ebank.ebank.dto.response;


import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class ClientResponseDTO {

    private Long id;
    private String nom;
    private String prenom;
    private String numeroIdentite;
    private String email;
    private String adressePostale;
}

