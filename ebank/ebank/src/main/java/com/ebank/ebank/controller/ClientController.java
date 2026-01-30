package com.ebank.ebank.controller;


import com.ebank.ebank.dto.request.ClientRequestDTO;
import com.ebank.ebank.dto.response.ClientResponseDTO;
import com.ebank.ebank.service.ClientService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clients")
@RequiredArgsConstructor
public class ClientController {

    private final ClientService clientService;

    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public ClientResponseDTO createClient(@RequestBody ClientRequestDTO dto) {
        return clientService.createClient(dto);
    }
}
