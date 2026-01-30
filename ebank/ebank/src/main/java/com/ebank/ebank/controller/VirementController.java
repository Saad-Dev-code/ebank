package com.ebank.ebank.controller;


import com.ebank.ebank.dto.request.VirementRequestDTO;
import com.ebank.ebank.service.VirementService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/virements")
@RequiredArgsConstructor
public class VirementController {

    private final VirementService virementService;

    @PostMapping
    @PreAuthorize("hasRole('CLIENT')")
    public void effectuerVirement(Authentication authentication,
                                  @RequestBody VirementRequestDTO dto) {
        virementService.effectuerVirement(authentication.getName(), dto);
    }
}
