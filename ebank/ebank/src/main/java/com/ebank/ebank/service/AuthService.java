package com.ebank.ebank.service;


import com.ebank.ebank.dto.request.ChangePasswordDTO;
import com.ebank.ebank.dto.request.LoginRequestDTO;
import com.ebank.ebank.dto.response.LoginResponseDTO;

public interface AuthService {

    LoginResponseDTO login(LoginRequestDTO request);

    void changePassword(String username, ChangePasswordDTO dto);
}

