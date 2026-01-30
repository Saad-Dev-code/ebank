package com.ebank.ebank.controller;


import com.ebank.ebank.dto.request.AccountRequestDTO;
import com.ebank.ebank.dto.response.AccountResponseDTO;
import com.ebank.ebank.service.AccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public AccountResponseDTO createAccount(@RequestBody AccountRequestDTO dto) {
        return accountService.createAccount(dto);
    }

    @GetMapping
    @PreAuthorize("hasRole('CLIENT')")
    public List<AccountResponseDTO> getMyAccounts(Authentication authentication) {
        return accountService.getAccountsByClient(authentication.getName());
    }
}

