package com.feedforward.dto;

import jakarta.validation.constraints.*;
import java.time.Instant;

public record DonationRequest(
    @NotBlank @Size(max = 120) String name,
    @NotBlank @Size(max = 120) String organization,
    @NotBlank @Size(max = 200) String city,
    @NotBlank @Size(max = 40) String category,
    @Min(1) @Max(10000) int servings,
    @NotBlank @Size(max = 1000) String notes,
    @NotNull @Future Instant expiresAt) {}
