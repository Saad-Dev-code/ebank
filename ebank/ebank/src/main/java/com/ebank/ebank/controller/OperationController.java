package com.ebank.ebank.controller;


import com.ebank.ebank.dto.response.OperationResponseDTO;
import com.ebank.ebank.service.OperationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/operations")
@RequiredArgsConstructor
public class OperationController {

    private final OperationService operationService;

    @GetMapping
    @PreAuthorize("hasRole('CLIENT')")
    public Page<OperationResponseDTO> getOperations(
            @RequestParam String rib,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return operationService.getOperations(rib, page, size);
    }
}

