package com.ebank.ebank.repository;


import com.ebank.ebank.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClientRepository extends JpaRepository<Client, Long> {

    Optional<Client> findByNumeroIdentite(String numeroIdentite);

    boolean existsByNumeroIdentite(String numeroIdentite);

    boolean existsByEmail(String email);
}
