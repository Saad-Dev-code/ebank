package com.ebank.ebank.service;


import com.ebank.ebank.dto.request.ClientRequestDTO;
import com.ebank.ebank.dto.response.ClientResponseDTO;

public interface ClientService {

    ClientResponseDTO createClient(ClientRequestDTO dto);
}
