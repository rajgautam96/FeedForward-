package com.feedforward.controller;

import com.feedforward.dto.DonationRequest;
import com.feedforward.model.Donation;
import com.feedforward.service.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/donations")
public class DonationController {
  private final DonationService service;
  private final AuthService auth;

  public DonationController(DonationService service, AuthService auth) {
    this.service = service;
    this.auth = auth;
  }

  @GetMapping
  public List<Donation> list() {
    return service.list();
  }

  @PostMapping
  public Donation create(
      @Valid @RequestBody DonationRequest request,
      @RequestHeader(value = "Authorization", required = false) String token) {
    return service.create(request, auth.require(token));
  }

  public record StatusRequest(@NotNull Donation.Status status) {}

  @PatchMapping("/{id}/status")
  public Donation status(
      @PathVariable String id,
      @Valid @RequestBody StatusRequest request,
      @RequestHeader(value = "Authorization", required = false) String token) {
    return service.advance(id, request.status(), auth.require(token));
  }
}
