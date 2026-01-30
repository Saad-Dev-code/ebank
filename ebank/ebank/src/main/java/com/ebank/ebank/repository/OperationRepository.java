package com.ebank.ebank.repository;


import com.ebank.ebank.entity.Account;
import com.ebank.ebank.entity.Operation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OperationRepository extends JpaRepository<Operation, Long> {

    Page<Operation> findByAccountOrderByDateOperationDesc(Account account, Pageable pageable);
}
