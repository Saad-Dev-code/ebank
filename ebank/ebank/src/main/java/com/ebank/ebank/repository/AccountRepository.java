package com.ebank.ebank.repository;


import com.ebank.ebank.entity.Account;
import com.ebank.ebank.entity.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Long> {

    Optional<Account> findByRib(String rib);

    List<Account> findByClient(Client client);

    boolean existsByRib(String rib);
}

