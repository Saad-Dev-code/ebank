package com.ebank.ebank.service;


import com.ebank.ebank.dto.request.AccountRequestDTO;
import com.ebank.ebank.dto.response.AccountResponseDTO;

import java.util.List;

public interface AccountService {

    AccountResponseDTO createAccount(AccountRequestDTO dto);

    List<AccountResponseDTO> getAccountsByClient(String username);
}
