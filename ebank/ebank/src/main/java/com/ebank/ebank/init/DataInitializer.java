package com.ebank.ebank.init;

import com.ebank.ebank.entity.*;
import com.ebank.ebank.entity.enums.*;
import com.ebank.ebank.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final PasswordEncoder passwordEncoder;

    @Bean
    CommandLineRunner initData(
            UserRepository userRepository,
            ClientRepository clientRepository,
            AccountRepository accountRepository,
            OperationRepository operationRepository
    ) {
        return args -> {

            if (userRepository.count() > 0) return;


            User agent = User.builder()
                    .username("agent@ebank.com")
                    .password(passwordEncoder.encode("1234"))
                    .role(Role.AGENT_GUICHET)
                    .enabled(true)
                    .build();
            userRepository.save(agent);

            User clientUser = User.builder()
                    .username("client@ebank.com")
                    .password(passwordEncoder.encode("1234"))
                    .role(Role.CLIENT)
                    .enabled(true)
                    .build();
            userRepository.save(clientUser);

            Client client = Client.builder()
                    .nom("Doe")
                    .prenom("John")
                    .numeroIdentite("ID123456")
                    .email("client@ebank.com")
                    .dateNaissance(LocalDate.of(1998, 5, 12))
                    .adressePostale("Casablanca, Maroc")
                    .user(clientUser)
                    .build();
            clientRepository.save(client);

            Account account1 = Account.builder()
                    .rib("RIB000111222")
                    .solde(new BigDecimal("5000"))
                    .status(AccountStatus.OUVERT)
                    .client(client)
                    .build();

            Account account2 = Account.builder()
                    .rib("RIB000333444")
                    .solde(new BigDecimal("3000"))
                    .status(AccountStatus.OUVERT)
                    .client(client)
                    .build();

            accountRepository.saveAll(List.of(account1, account2));


            operationRepository.save(Operation.builder()
                    .account(account1)
                    .type(OperationType.CREDIT)
                    .montant(new BigDecimal("5000"))
                    .dateOperation(LocalDateTime.now().minusDays(2))
                    .libelle("Versement initial")
                    .build());

         

            System.out.println("✅ Données initialisées avec succès");
        };
    }
}
