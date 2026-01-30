package com.ebank.ebank.service.impl;


import com.ebank.ebank.dto.response.OperationResponseDTO;
import com.ebank.ebank.entity.Account;
import com.ebank.ebank.repository.AccountRepository;
import com.ebank.ebank.repository.OperationRepository;
import com.ebank.ebank.service.OperationService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OperationServiceImpl implements OperationService {

    private final OperationRepository operationRepository;
    private final AccountRepository accountRepository;
    private final ModelMapper modelMapper;

    @Override
    public Page<OperationResponseDTO> getOperations(String rib, int page, int size) {

        Account account = accountRepository.findByRib(rib)
                .orElseThrow(() -> new RuntimeException("Compte introuvable"));

        PageRequest pageable = PageRequest.of(page, size);
        return operationRepository
                .findByAccountOrderByDateOperationDesc(account, pageable)
                .map(op -> modelMapper.map(op, OperationResponseDTO.class));
    }
}

