package com.ebank.ebank.service;


import com.ebank.ebank.dto.response.OperationResponseDTO;
import org.springframework.data.domain.Page;

public interface OperationService {

    Page<OperationResponseDTO> getOperations(String rib, int page, int size);
}
