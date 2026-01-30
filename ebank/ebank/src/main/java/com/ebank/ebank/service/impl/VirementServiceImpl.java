package com.ebank.ebank.service.impl;


import com.ebank.ebank.dto.request.VirementRequestDTO;
import com.ebank.ebank.entity.Account;
import com.ebank.ebank.entity.Operation;
import com.ebank.ebank.entity.enums.AccountStatus;
import com.ebank.ebank.entity.enums.OperationType;
import com.ebank.ebank.exception.BusinessException;
import com.ebank.ebank.repository.AccountRepository;
import com.ebank.ebank.repository.OperationRepository;
import com.ebank.ebank.service.VirementService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class VirementServiceImpl implements VirementService {

    private final AccountRepository accountRepository;
    private final OperationRepository operationRepository;

    @Override
    @Transactional
    public void effectuerVirement(String username, VirementRequestDTO dto) {

        Account source = accountRepository.findByRib(dto.getRibSource())
                .orElseThrow(() -> new BusinessException("Compte source introuvable"));

        Account dest = accountRepository.findByRib(dto.getRibDestination())
                .orElseThrow(() -> new BusinessException("Compte destination introuvable"));

        if (source.getStatus() != AccountStatus.OUVERT)
            throw new BusinessException("Compte bloqué ou clôturé");

        if (source.getSolde().compareTo(dto.getMontant()) < 0)
            throw new BusinessException("Solde insuffisant");

        source.setSolde(source.getSolde().subtract(dto.getMontant()));
        dest.setSolde(dest.getSolde().add(dto.getMontant()));

        accountRepository.save(source);
        accountRepository.save(dest);

        operationRepository.save(Operation.builder()
                .account(source)
                .type(OperationType.DEBIT)
                .montant(dto.getMontant())
                .dateOperation(LocalDateTime.now())
                .libelle(dto.getMotif())
                .build());

        operationRepository.save(Operation.builder()
                .account(dest)
                .type(OperationType.CREDIT)
                .montant(dto.getMontant())
                .dateOperation(LocalDateTime.now())
                .libelle(dto.getMotif())
                .build());
    }
}

