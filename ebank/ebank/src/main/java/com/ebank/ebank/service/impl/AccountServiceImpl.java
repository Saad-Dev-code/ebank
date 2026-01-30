package com.ebank.ebank.service.impl;


import com.ebank.ebank.dto.request.AccountRequestDTO;
import com.ebank.ebank.dto.response.AccountResponseDTO;
import com.ebank.ebank.entity.Account;
import com.ebank.ebank.entity.Client;
import com.ebank.ebank.entity.enums.AccountStatus;
import com.ebank.ebank.exception.BusinessException;
import com.ebank.ebank.repository.AccountRepository;
import com.ebank.ebank.repository.ClientRepository;
import com.ebank.ebank.service.AccountService;
import com.ebank.ebank.util.RIBValidator;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final AccountRepository accountRepository;
    private final ClientRepository clientRepository;
    private final ModelMapper modelMapper;

    @Override
    public AccountResponseDTO createAccount(AccountRequestDTO dto) {

        if (!RIBValidator.isValid(dto.getRib()))
            throw new BusinessException("RIB invalide");

        Client client = clientRepository
                .findByNumeroIdentite(dto.getNumeroIdentite())
                .orElseThrow(() -> new BusinessException("Client inexistant"));

        Account account = Account.builder()
                .rib(dto.getRib())
                .solde(dto.getSolde())
                .status(AccountStatus.OUVERT)
                .client(client)
                .build();

        accountRepository.save(account);

        return modelMapper.map(account, AccountResponseDTO.class);
    }

    @Override
    public List<AccountResponseDTO> getAccountsByClient(String username) {
        Client client = clientRepository.findAll().stream()
                .filter(c -> c.getUser().getUsername().equals(username))
                .findFirst()
                .orElseThrow(() -> new BusinessException("Client non trouvé"));

        return accountRepository.findByClient(client)
                .stream()
                .map(a -> modelMapper.map(a, AccountResponseDTO.class))
                .toList();
    }
}
