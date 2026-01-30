package com.ebank.ebank.dto.response;


import com.ebank.ebank.entity.enums.OperationType;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter
public class OperationResponseDTO {

    private Long id;
    private OperationType type;
    private BigDecimal montant;
    private LocalDateTime dateOperation;
    private String libelle;
}

