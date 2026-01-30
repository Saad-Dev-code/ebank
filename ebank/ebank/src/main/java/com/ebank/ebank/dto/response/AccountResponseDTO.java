package com.ebank.ebank.dto.response;


import com.ebank.ebank.entity.enums.AccountStatus;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter @Setter
public class AccountResponseDTO {

    private Long id;
    private String rib;
    private BigDecimal solde;
    private AccountStatus status;
}
