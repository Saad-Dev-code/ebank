package com.ebank.ebank.dto.request;


import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter @Setter
public class AccountRequestDTO {

    private String rib;
    private String numeroIdentite;
    private BigDecimal solde;
}

