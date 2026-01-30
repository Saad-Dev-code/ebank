package com.ebank.ebank.dto.request;


import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter @Setter
public class VirementRequestDTO {

    private String ribSource;
    private String ribDestination;
    private BigDecimal montant;
    private String motif;
}
