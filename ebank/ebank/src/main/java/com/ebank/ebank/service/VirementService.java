package com.ebank.ebank.service;


import com.ebank.ebank.dto.request.VirementRequestDTO;

public interface VirementService {

    void effectuerVirement(String username, VirementRequestDTO dto);
}

