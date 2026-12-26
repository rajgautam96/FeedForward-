package com.feedforward.service;

import com.feedforward.dto.DonationRequest;
import com.feedforward.model.*;
import com.feedforward.repository.DonationRepository;
import java.time.Instant;
import java.util.List;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DonationService {
  private final DonationRepository repository;

  public DonationService(DonationRepository repository) {
    this.repository = repository;
  }

  public List<Donation> list() {
    return repository.findAllByOrderByExpiresAtAsc();
  }

  @Transactional
  public Donation create(DonationRequest r, UserAccount user) {
    if (!user.role.equals("DONOR"))
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only donors can publish listings.");
    if (!Set.of("Cooked meals", "Bakery", "Produce", "Packaged food").contains(r.category()))
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown category.");
    Donation d = new Donation();
    d.name = r.name();
    d.organization = r.organization();
    d.city = r.city();
    d.category = r.category();
    d.servings = r.servings();
    d.notes = r.notes();
    d.expiresAt = r.expiresAt();
    d.ownerId = user.id;
    return repository.save(d);
  }

  @Transactional
  public Donation advance(String id, Donation.Status next, UserAccount user) {
    Donation d =
        repository
            .lockById(id)
            .orElseThrow(
                () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Donation not found."));
    if (d.status == Donation.Status.AVAILABLE && next == Donation.Status.CLAIMED) {
      if (!Set.of("NGO", "VOLUNTEER").contains(user.role) || user.id.equals(d.ownerId))
        throw new ResponseStatusException(
            HttpStatus.FORBIDDEN, "Only a recipient or volunteer can claim a donation.");
      if (!d.expiresAt.isAfter(Instant.now()))
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Donation has expired.");
      d.claimedBy = user.id;
    } else {
      if (!user.id.equals(d.claimedBy))
        throw new ResponseStatusException(
            HttpStatus.FORBIDDEN, "Only the assigned collector can update pickup.");
      if (!((d.status == Donation.Status.CLAIMED && next == Donation.Status.COLLECTED)
          || (d.status == Donation.Status.COLLECTED && next == Donation.Status.DELIVERED)))
        throw new ResponseStatusException(HttpStatus.CONFLICT, "Invalid pickup transition.");
    }
    d.status = next;
    return repository.save(d);
  }
}
