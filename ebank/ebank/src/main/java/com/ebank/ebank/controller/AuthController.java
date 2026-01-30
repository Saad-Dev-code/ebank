package com.ebank.ebank.controller;


import com.ebank.ebank.dto.request.ChangePasswordDTO;
import com.ebank.ebank.dto.request.LoginRequestDTO;
import com.ebank.ebank.dto.response.LoginResponseDTO;
import com.ebank.ebank.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody LoginRequestDTO dto) {
        return authService.login(dto);
    }

    @PostMapping("/change-password")
    public void changePassword(Authentication authentication,
                               @RequestBody ChangePasswordDTO dto) {
        authService.changePassword(authentication.getName(), dto);
    }
}

