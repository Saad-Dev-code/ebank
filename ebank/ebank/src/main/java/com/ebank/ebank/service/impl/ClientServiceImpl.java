package com.ebank.ebank.service.impl;


import com.ebank.ebank.dto.request.ClientRequestDTO;
import com.ebank.ebank.dto.response.ClientResponseDTO;
import com.ebank.ebank.entity.Client;
import com.ebank.ebank.entity.User;
import com.ebank.ebank.entity.enums.Role;
import com.ebank.ebank.exception.BusinessException;
import com.ebank.ebank.repository.ClientRepository;
import com.ebank.ebank.repository.UserRepository;
import com.ebank.ebank.service.ClientService;
import com.ebank.ebank.service.EmailService;
import com.ebank.ebank.util.PasswordGenerator;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final ModelMapper modelMapper;

    @Override
    public ClientResponseDTO createClient(ClientRequestDTO dto) {

        if (clientRepository.existsByNumeroIdentite(dto.getNumeroIdentite()))
            throw new BusinessException("Numéro d'identité déjà utilisé");

        if (clientRepository.existsByEmail(dto.getEmail()))
            throw new BusinessException("Email déjà utilisé");

        String rawPassword = PasswordGenerator.generate();
        String username = dto.getEmail();

        User user = User.builder()
                .username(username)
                .password(passwordEncoder.encode(rawPassword))
                .role(Role.CLIENT)
                .enabled(true)
                .build();

        userRepository.save(user);

        Client client = modelMapper.map(dto, Client.class);
        client.setUser(user);

        clientRepository.save(client);

        emailService.sendCredentials(dto.getEmail(), username, rawPassword);

        return modelMapper.map(client, ClientResponseDTO.class);
    }
}

